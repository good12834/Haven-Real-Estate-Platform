const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
      index: true,
    },
    agent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ['general', 'viewing_request', 'offer', 'callback_request'],
      default: 'general',
    },
    message: {
      type: String,
      required: true,
      maxlength: 2000,
    },
    contactInfo: {
      name: String,
      email: String,
      phone: String,
    },
    // For viewing requests
    proposedDate: Date,
    proposedTimeSlot: String,
    confirmedDate: Date,

    // For offers
    offerAmount: Number,

    status: {
      type: String,
      enum: ['new', 'contacted', 'scheduled', 'completed', 'declined', 'cancelled'],
      default: 'new',
      index: true,
    },

    agentNotes: { type: String, maxlength: 1000 },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

inquirySchema.index({ agent: 1, status: 1, createdAt: -1 });
inquirySchema.index({ user: 1, createdAt: -1 });
inquirySchema.index({ property: 1, status: 1 });

module.exports = mongoose.model('Inquiry', inquirySchema);
