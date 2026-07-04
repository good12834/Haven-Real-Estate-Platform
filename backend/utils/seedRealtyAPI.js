require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Property = require('../models/Property');
const RealtyAPI = require('../services/realtyapi');

const api = new RealtyAPI(process.env.REALTYAPI_KEY);

function mapListing(listing) {
  return {
    title: `${listing.beds || 0} bed ${listing.property_type || 'property'} on ${listing.address?.line || 'Unknown'}`,
    description: listing.description_text || `${listing.beds || 0} bed, ${listing.baths || 0} bath ${listing.property_type || 'property'} in ${listing.address?.city || ''}`,
    listingType: listing.status === 'for_rent' ? 'rent' : 'sale',
    propertyType: (listing.property_type || 'house').replace(/s$/, ''),
    status: listing.status === 'for_sale' || listing.status === 'for_rent' ? 'active' : 'pending',
    price: {
      amount: listing.list_price || 0,
      currency: 'USD',
      period: listing.status === 'for_rent' ? 'month' : 'total',
    },
    address: {
      street: listing.address?.line || '',
      city: listing.address?.city || '',
      state: listing.address?.state_code || listing.address?.state || '',
      zipCode: listing.address?.postal_code || '',
      country: listing.address?.country || 'USA',
    },
    location: {
      type: 'Point',
      coordinates: [listing.address?.longitude || 0, listing.address?.latitude || 0],
    },
    details: {
      bedrooms: listing.beds || 0,
      bathrooms: parseFloat(listing.baths) || 0,
      areaSqft: listing.sqft || 0,
    },
    images: (listing.photos || []).slice(0, 10).map((url, i) => ({
      url,
      isPrimary: i === 0,
      order: i,
    })),
    isFeatured: false,
    isVerified: false,
  };
}

async function seed({ location, limit = 20, provider = RealtyAPI.PROVIDERS.REALTOR }) {
  await connectDB();

  console.log(`Fetching up to ${limit} listings from ${provider} for "${location}"...`);
  const data = await api.searchByLocation(provider, location, { limit });
  const listings = data.searchResults || [];

  if (listings.length === 0) {
    console.log('No listings found.');
    await mongoose.disconnect();
    return;
  }

  let imported = 0;

  const User = require('../models/User');
  let defaultAgent = await User.findOne({ role: 'agent' });
  if (!defaultAgent) {
    defaultAgent = await User.findOne({ role: 'admin' });
  }
  if (!defaultAgent) {
    console.log('No agent or admin user found. Creating a default agent...');
    const bcrypt = require('bcryptjs');
    defaultAgent = await User.create({
      name: 'Default Agent',
      email: 'agent@havenrealestate.com',
      password: 'changeme123',
      role: 'agent',
    });
    console.log(`Created default agent: ${defaultAgent.email}`);
  }

  for (const listing of listings.slice(0, limit)) {
    const mapped = mapListing(listing);
    const exists = await Property.findOne({
      'address.street': mapped.address.street,
      'price.amount': mapped.price.amount,
    });
    if (!exists) {
      mapped.agent = defaultAgent._id;
      await Property.create(mapped);
      imported++;
    }
  }

  console.log(`Imported ${imported} new properties (${listings.length - imported} duplicates skipped).`);
  await mongoose.disconnect();
}

const location = process.argv[2] || 'New York,NY';
const limit = parseInt(process.argv[3], 10) || 20;
seed({ location, limit }).catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
