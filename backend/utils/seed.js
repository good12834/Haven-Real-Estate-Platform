require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Property = require('../models/Property');

const IMAGES = [
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2',
  'https://images.unsplash.com/photo-1568605114967-8130f3a36994',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
  'https://images.unsplash.com/photo-1580587771525-78b9dba3b914',
];

const CITIES = [
  { city: 'New York', state: 'NY', country: 'USA', coords: [-74.006, 40.7128] },
  { city: 'Miami', state: 'FL', country: 'USA', coords: [-80.1918, 25.7617] },
  { city: 'Austin', state: 'TX', country: 'USA', coords: [-97.7431, 30.2672] },
  { city: 'Seattle', state: 'WA', country: 'USA', coords: [-122.3321, 47.6062] },
  { city: 'Denver', state: 'CO', country: 'USA', coords: [-104.9903, 39.7392] },
  { city: 'Los Angeles', state: 'CA', country: 'USA', coords: [-118.2437, 34.0522] },
  { city: 'Chicago', state: 'IL', country: 'USA', coords: [-87.6298, 41.8781] },
  { city: 'San Francisco', state: 'CA', country: 'USA', coords: [-122.4194, 37.7749] },
  { city: 'London', state: 'England', country: 'UK', coords: [-0.1276, 51.5074] },
  { city: 'Manchester', state: 'England', country: 'UK', coords: [-2.2426, 53.4808] },
  { city: 'Birmingham', state: 'England', country: 'UK', coords: [-1.8904, 52.4862] },
  { city: 'Toronto', state: 'ON', country: 'Canada', coords: [-79.3832, 43.6532] },
  { city: 'Vancouver', state: 'BC', country: 'Canada', coords: [-123.1207, 49.2827] },
  { city: 'Dubai', state: 'DXB', country: 'UAE', coords: [55.2708, 25.2048] },
  { city: 'Sydney', state: 'NSW', country: 'Australia', coords: [151.2093, -33.8688] },
  { city: 'Paris', state: 'Île-de-France', country: 'France', coords: [2.3522, 48.8566] },
];

const PROPERTY_TYPES = ['house', 'apartment', 'condo', 'townhouse', 'villa', 'studio', 'commercial', 'land'];
const AMENITIES = ['pool', 'gym', 'parking', 'garden', 'balcony', 'security', 'air_conditioning', 'pet_friendly'];

const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

async function seed() {
  await connectDB();
  console.log('Clearing existing data...');
  await Promise.all([User.deleteMany({}), Property.deleteMany({})]);

  console.log('Creating users...');
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@realestate.com',
    password: 'password123',
    role: 'admin',
  });
  const agents = await User.create([
    {
      name: 'Sarah Mitchell',
      email: 'sarah@realestate.com',
      password: 'password123',
      role: 'agent',
      phone: '555-0101',
      agentProfile: { agency: 'Prime Properties', licenseNumber: 'TX-88213', bio: 'Specializing in luxury homes across Texas.', yearsExperience: 8, verified: true },
    },
    {
      name: 'James Carter',
      email: 'james@realestate.com',
      password: 'password123',
      role: 'agent',
      phone: '555-0102',
      agentProfile: { agency: 'Skyline Realty', licenseNumber: 'CO-44921', bio: 'Helping families find their dream home for over a decade.', yearsExperience: 12, verified: true },
    },
  ]);

  const buyer = await User.create({
    name: 'Alex Johnson',
    email: 'alex@example.com',
    password: 'password123',
    role: 'user',
    phone: '555-0199',
  });

  console.log('Creating properties...');
  const properties = [];

  const ensureCombos = [];
  CITIES.forEach((loc) => {
    PROPERTY_TYPES.forEach((pt) => {
      [{ amount: 350000, period: 'total' }, { amount: 750000, period: 'total' }, { amount: 1500000, period: 'total' }, { amount: 2500, period: 'month' }].forEach((p) => {
        ensureCombos.push({ loc, propertyType: pt, price: p });
      });
    });
  });

  const comboIdx = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;

  for (let i = 0; i < 600; i++) {
    let loc, propertyType, price, listingType;

    if (i < ensureCombos.length) {
      const c = ensureCombos[i];
      loc = c.loc;
      propertyType = c.propertyType;
      price = c.price;
      listingType = price.period === 'month' ? 'rent' : 'sale';
    } else {
      loc = rand(CITIES);
      propertyType = rand(PROPERTY_TYPES);
      listingType = Math.random() > 0.5 ? 'sale' : 'rent';
      price = listingType === 'sale'
        ? { amount: randInt(180000, 2500000), period: 'total' }
        : { amount: randInt(1200, 8000), period: 'month' };
    }

    const agent = rand(agents);
    const bedrooms = randInt(1, 5);

    properties.push({
      title: `${bedrooms} Bedroom ${propertyType.charAt(0).toUpperCase() + propertyType.slice(1)} in ${loc.city}, ${loc.country}`,
      description: `A beautifully maintained ${propertyType} located in the heart of ${loc.city}, ${loc.country}. This home features modern finishes, an open floor plan, and easy access to local amenities. Perfect for families or professionals looking for comfort and convenience.`,
      listingType,
      propertyType,
      status: 'active',
      price: { amount: price.amount, period: price.period, negotiable: Math.random() > 0.6 },
      fees: { hoa: randInt(0, 300), tax: randInt(0, 500), serviceFee: randInt(0, 150) },
      address: {
        street: `${randInt(100, 9999)} ${rand(['Main St', 'Oak Ave', 'Maple Dr', 'Sunset Blvd', 'Park Ln'])}`,
        city: loc.city,
        state: loc.state,
        zipCode: String(randInt(10000, 99999)),
      },
      location: {
        type: 'Point',
        coordinates: [loc.coords[0] + (Math.random() - 0.5) * 0.2, loc.coords[1] + (Math.random() - 0.5) * 0.2],
      },
      details: {
        bedrooms,
        bathrooms: randInt(1, 4),
        areaSqft: randInt(600, 4500),
        lotSizeSqft: randInt(0, 8000),
        yearBuilt: randInt(1970, 2024),
        floors: randInt(1, 3),
        parkingSpaces: randInt(0, 3),
        furnished: Math.random() > 0.7,
      },
      amenities: [...new Set(Array.from({ length: randInt(2, 5) }, () => rand(AMENITIES)))],
      images: Array.from({ length: 3 }, (_, idx) => ({
        url: `${rand(IMAGES)}?auto=format&fit=crop&w=1200&q=80&sig=${i}${idx}`,
        isPrimary: idx === 0,
        order: idx,
      })),
      agent: agent._id,
      isFeatured: Math.random() > 0.75,
      isVerified: true,
    });
  }

  const createdProperties = await Property.create(properties);

  console.log('✅ Seed complete!');
  console.log(`Admin: admin@realestate.com / password123`);
  console.log(`Agent: sarah@realestate.com / password123`);
  console.log(`Agent: james@realestate.com / password123`);
  console.log(`Buyer: alex@example.com / password123`);
  console.log(`Created ${createdProperties.length} properties.`);

  const featured = await Property.countDocuments({ isFeatured: true, status: 'active' });
  console.log(`Featured properties: ${featured}`);

  await mongoose.connection.close();
  const { disconnectDB } = require('../config/db');
  await disconnectDB();
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});