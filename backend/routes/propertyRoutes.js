const express = require('express');
const propertyController = require('../controllers/propertyController');
const reviewController = require('../controllers/reviewController');
const { protect, optionalAuth, restrictTo } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { propertySchema, reviewSchema } = require('../utils/validators');

const router = express.Router();

router.get('/', propertyController.getProperties);
router.get('/featured', propertyController.getFeatured);
router.get('/agent/:agentId', propertyController.getAgentListings);

router.get('/me/favorites', protect, propertyController.getMyFavorites);

router.get('/:idOrSlug', propertyController.getProperty);

router.post(
  '/',
  protect,
  restrictTo('agent', 'admin'),
  validate(propertySchema),
  propertyController.createProperty
);
router.patch('/:id', protect, restrictTo('agent', 'admin'), propertyController.updateProperty);
router.delete('/:id', protect, restrictTo('agent', 'admin'), propertyController.deleteProperty);

router.post('/:id/favorite', protect, propertyController.toggleFavorite);

// Nested review routes
router.get('/:propertyId/reviews', reviewController.getPropertyReviews);
router.post(
  '/:propertyId/reviews',
  protect,
  validate(reviewSchema),
  reviewController.createReview
);

module.exports = router;
