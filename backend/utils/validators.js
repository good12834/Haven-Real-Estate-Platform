const { z } = require('zod');

const registerSchema = z.object({
  name: z.string().min(2).max(60),
  email: z.string().email(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  phone: z.string().optional(),
  role: z.enum(['user', 'agent']).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, 'Password is required'),
});

const updateMeSchema = z.object({
  name: z.string().min(2).max(60).optional(),
  phone: z.string().optional(),
  agentProfile: z
    .object({
      agency: z.string().optional(),
      licenseNumber: z.string().optional(),
      bio: z.string().max(1000).optional(),
      yearsExperience: z.number().min(0).optional(),
    })
    .optional(),
});

const coordinatesSchema = z.tuple([z.number(), z.number()]);

const propertySchema = z.object({
  title: z.string().min(5).max(150),
  description: z.string().min(20).max(5000),
  listingType: z.enum(['sale', 'rent']),
  propertyType: z.enum(['house', 'apartment', 'condo', 'townhouse', 'land', 'commercial', 'villa', 'studio']),
  price: z.object({
    amount: z.number().min(0),
    currency: z.string().optional(),
    period: z.enum(['total', 'month', 'year']).optional(),
    negotiable: z.boolean().optional(),
  }),
  fees: z
    .object({
      hoa: z.number().optional(),
      tax: z.number().optional(),
      serviceFee: z.number().optional(),
    })
    .optional(),
  address: z.object({
    street: z.string().min(1),
    city: z.string().min(1),
    state: z.string().min(1),
    zipCode: z.string().min(1),
    country: z.string().optional(),
  }),
  location: z.object({
    coordinates: coordinatesSchema,
  }),
  details: z.object({
    bedrooms: z.number().min(0),
    bathrooms: z.number().min(0),
    areaSqft: z.number().min(0),
    lotSizeSqft: z.number().optional(),
    yearBuilt: z.number().optional(),
    floors: z.number().optional(),
    parkingSpaces: z.number().optional(),
    furnished: z.boolean().optional(),
  }),
  amenities: z.array(z.string()).optional(),
  images: z
    .array(
      z.object({
        url: z.string().url(),
        caption: z.string().optional(),
        isPrimary: z.boolean().optional(),
      })
    )
    .optional(),
  videoTourUrl: z.string().optional(),
  virtualTourUrl: z.string().optional(),
  availableFrom: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

const inquirySchema = z.object({
  property: z.string(),
  type: z.enum(['general', 'viewing_request', 'offer', 'callback_request']).optional(),
  message: z.string().min(5).max(2000),
  contactInfo: z
    .object({
      name: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
    })
    .optional(),
  proposedDate: z.string().optional(),
  proposedTimeSlot: z.string().optional(),
  offerAmount: z.number().optional(),
});

const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  title: z.string().max(120).optional(),
  comment: z.string().min(5).max(1500),
});

module.exports = {
  registerSchema,
  loginSchema,
  updateMeSchema,
  propertySchema,
  inquirySchema,
  reviewSchema,
};
