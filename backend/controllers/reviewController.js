const Review = require('../models/Review');
const { AppError, catchAsync } = require('../middleware/errorHandler');

// GET /api/properties/:propertyId/reviews
exports.getPropertyReviews = catchAsync(async (req, res) => {
  const reviews = await Review.find({ property: req.params.propertyId, status: 'approved' })
    .populate('user', 'name avatar')
    .sort('-createdAt');
  res.status(200).json({ status: 'success', results: reviews.length, data: { reviews } });
});

// POST /api/properties/:propertyId/reviews
exports.createReview = catchAsync(async (req, res, next) => {
  const existing = await Review.findOne({ property: req.params.propertyId, user: req.user._id });
  if (existing) return next(new AppError('You have already reviewed this property.', 400));

  const review = await Review.create({
    ...req.body,
    property: req.params.propertyId,
    user: req.user._id,
  });

  res.status(201).json({ status: 'success', data: { review } });
});

// PATCH /api/reviews/:id
exports.updateReview = catchAsync(async (req, res, next) => {
  const review = await Review.findById(req.params.id);
  if (!review) return next(new AppError('Review not found.', 404));
  if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('You do not have permission to edit this review.', 403));
  }

  ['rating', 'title', 'comment'].forEach((f) => {
    if (req.body[f] !== undefined) review[f] = req.body[f];
  });
  await review.save();

  res.status(200).json({ status: 'success', data: { review } });
});

// DELETE /api/reviews/:id
exports.deleteReview = catchAsync(async (req, res, next) => {
  const review = await Review.findById(req.params.id);
  if (!review) return next(new AppError('Review not found.', 404));
  if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('You do not have permission to delete this review.', 403));
  }
  await Review.findOneAndDelete({ _id: review._id });
  res.status(204).json({ status: 'success', data: null });
});

// Agent responds to a review
// PATCH /api/reviews/:id/respond
exports.respondToReview = catchAsync(async (req, res, next) => {
  const review = await Review.findById(req.params.id).populate('property');
  if (!review) return next(new AppError('Review not found.', 404));
  if (review.property.agent.toString() !== req.user._id.toString()) {
    return next(new AppError('Only the listing agent can respond to this review.', 403));
  }
  review.agentResponse = { text: req.body.text, respondedAt: Date.now() };
  await review.save();
  res.status(200).json({ status: 'success', data: { review } });
});
