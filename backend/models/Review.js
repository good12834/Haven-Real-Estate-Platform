const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
      index: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    title: { type: String, maxlength: 120 },
    comment: {
      type: String,
      required: true,
      maxlength: 1500,
    },
    images: [{ url: String, publicId: String }],

    // Moderation
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'flagged'],
      default: 'approved',
      index: true,
    },
    moderationNote: String,

    agentResponse: {
      text: { type: String, maxlength: 1000 },
      respondedAt: Date,
    },

    helpfulVotes: { type: Number, default: 0 },
    reportCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

reviewSchema.index({ property: 1, user: 1 }, { unique: true }); // one review per user per property
reviewSchema.index({ property: 1, status: 1, createdAt: -1 });

// Recalculate property rating aggregate after save/remove
reviewSchema.statics.recalcRatings = async function (propertyId) {
  const Property = mongoose.model('Property');
  const stats = await this.aggregate([
    { $match: { property: propertyId, status: 'approved' } },
    { $group: { _id: '$property', avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);

  if (stats.length > 0) {
    await Property.findByIdAndUpdate(propertyId, {
      ratingsAverage: Math.round(stats[0].avg * 10) / 10,
      ratingsCount: stats[0].count,
    });
  } else {
    await Property.findByIdAndUpdate(propertyId, { ratingsAverage: 0, ratingsCount: 0 });
  }
};

reviewSchema.post('save', function () {
  this.constructor.recalcRatings(this.property);
});

reviewSchema.post('findOneAndDelete', function (doc) {
  if (doc) doc.constructor.recalcRatings(doc.property);
});

module.exports = mongoose.model('Review', reviewSchema);
