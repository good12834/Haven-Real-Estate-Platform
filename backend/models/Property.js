const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 150,
    },
    slug: { type: String, unique: true, index: true },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: 5000,
    },
    listingType: {
      type: String,
      enum: ['sale', 'rent'],
      required: true,
      index: true,
    },
    propertyType: {
      type: String,
      enum: ['house', 'apartment', 'condo', 'townhouse', 'land', 'commercial', 'villa', 'studio'],
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['draft', 'active', 'pending', 'sold', 'rented', 'archived'],
      default: 'active',
      index: true,
    },

    price: {
      amount: { type: Number, required: true, min: 0, index: true },
      currency: { type: String, default: 'USD' },
      period: { type: String, enum: ['total', 'month', 'year'], default: 'total' }, // for rentals
      negotiable: { type: Boolean, default: false },
    },

    // HOA / extra fees for transparency
    fees: {
      hoa: { type: Number, default: 0 },
      tax: { type: Number, default: 0 },
      serviceFee: { type: Number, default: 0 },
    },

    address: {
      street: { type: String, required: true },
      city: { type: String, required: true, index: true },
      state: { type: String, required: true, index: true },
      zipCode: { type: String, required: true },
      country: { type: String, default: 'USA' },
      formattedAddress: String,
    },

    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: {
        type: [Number], // [lng, lat]
        required: true,
        validate: {
          validator: (v) => v.length === 2,
          message: 'Coordinates must be [longitude, latitude]',
        },
      },
    },

    details: {
      bedrooms: { type: Number, required: true, min: 0, index: true },
      bathrooms: { type: Number, required: true, min: 0 },
      areaSqft: { type: Number, required: true, min: 0 },
      lotSizeSqft: { type: Number, default: 0 },
      yearBuilt: { type: Number },
      floors: { type: Number, default: 1 },
      parkingSpaces: { type: Number, default: 0 },
      furnished: { type: Boolean, default: false },
    },

    amenities: [
      {
        type: String,
        enum: [
          'pool', 'gym', 'parking', 'garden', 'balcony', 'elevator', 'security',
          'air_conditioning', 'heating', 'wifi', 'pet_friendly', 'laundry',
          'fireplace', 'garage', 'waterfront', 'mountain_view', 'city_view',
        ],
      },
    ],

    images: [
      {
        url: { type: String, required: true },
        publicId: String,
        caption: String,
        isPrimary: { type: Boolean, default: false },
        order: { type: Number, default: 0 },
      },
    ],

    videoTourUrl: { type: String, default: '' },
    virtualTourUrl: { type: String, default: '' },

    agent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },

    views: { type: Number, default: 0 },
    favoritesCount: { type: Number, default: 0 },
    inquiriesCount: { type: Number, default: 0 },

    ratingsAverage: { type: Number, default: 0, min: 0, max: 5 },
    ratingsCount: { type: Number, default: 0 },

    isFeatured: { type: Boolean, default: false, index: true },
    isVerified: { type: Boolean, default: false },

    availableFrom: { type: Date, default: Date.now },

    tags: [{ type: String, trim: true }],
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

// Indexes for performant search/filter
propertySchema.index({ location: '2dsphere' });
propertySchema.index({ title: 'text', description: 'text', 'address.city': 'text', 'address.state': 'text' });
propertySchema.index({ 'price.amount': 1, listingType: 1, propertyType: 1 });
propertySchema.index({ status: 1, isFeatured: 1, createdAt: -1 });
propertySchema.index({ 'details.bedrooms': 1, 'details.bathrooms': 1 });
propertySchema.index({ 'address.city': 1, 'address.state': 1 });
propertySchema.index({ agent: 1, status: 1 });

// Slug generation
propertySchema.pre('validate', function (next) {
  if (this.isModified('title') || !this.slug) {
    this.slug =
      this.title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .slice(0, 80) +
      '-' +
      Math.random().toString(36).slice(2, 7);
  }
  next();
});

propertySchema.pre('save', function (next) {
  this.address.formattedAddress = `${this.address.street}, ${this.address.city}, ${this.address.state} ${this.address.zipCode}`;
  next();
});

propertySchema.virtual('pricePerSqft').get(function () {
  if (!this.details?.areaSqft) return 0;
  return Math.round(this.price.amount / this.details.areaSqft);
});

propertySchema.virtual('reviews', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'property',
});

module.exports = mongoose.model('Property', propertySchema);
