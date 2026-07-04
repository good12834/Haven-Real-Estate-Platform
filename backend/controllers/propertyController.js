const Property = require('../models/Property');
const User = require('../models/User');
const { AppError, catchAsync } = require('../middleware/errorHandler');

// GET /api/properties  (search + filter + paginate)
exports.getProperties = catchAsync(async (req, res) => {
  const {
    q,
    listingType,
    propertyType,
    city,
    state,
    minPrice,
    maxPrice,
    minBedrooms,
    minBathrooms,
    minArea,
    maxArea,
    amenities,
    status = 'active',
    isFeatured,
    lat,
    lng,
    radiusKm,
    sort = '-createdAt',
    page = 1,
    limit = 12,
  } = req.query;

  const filter = {};
  if (status) filter.status = status;
  if (listingType) filter.listingType = listingType;
  if (propertyType) filter.propertyType = propertyType;
  if (city) filter['address.city'] = new RegExp(city, 'i');
  if (state) filter['address.state'] = new RegExp(state, 'i');
  if (isFeatured) filter.isFeatured = isFeatured === 'true';

  if (minPrice || maxPrice) {
    filter['price.amount'] = {};
    if (minPrice) filter['price.amount'].$gte = Number(minPrice);
    if (maxPrice) filter['price.amount'].$lte = Number(maxPrice);
  }

  if (minBedrooms) filter['details.bedrooms'] = { $gte: Number(minBedrooms) };
  if (minBathrooms) filter['details.bathrooms'] = { $gte: Number(minBathrooms) };

  if (minArea || maxArea) {
    filter['details.areaSqft'] = {};
    if (minArea) filter['details.areaSqft'].$gte = Number(minArea);
    if (maxArea) filter['details.areaSqft'].$lte = Number(maxArea);
  }

  if (amenities) {
    const amenityList = Array.isArray(amenities) ? amenities : amenities.split(',');
    filter.amenities = { $all: amenityList };
  }

  if (q) {
    filter.$text = { $search: q };
  }

  if (lat && lng) {
    filter.location = {
      $geoWithin: {
        $centerSphere: [[Number(lng), Number(lat)], (Number(radiusKm) || 25) / 6378.1],
      },
    };
  }

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(50, Math.max(1, Number(limit)));
  const skip = (pageNum - 1) * limitNum;

  const [properties, total] = await Promise.all([
    Property.find(filter)
      .populate('agent', 'name email phone avatar agentProfile')
      .sort(sort)
      .skip(skip)
      .limit(limitNum),
    Property.countDocuments(filter),
  ]);

  res.status(200).json({
    status: 'success',
    results: properties.length,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
    data: { properties },
  });
});

// GET /api/properties/:idOrSlug
exports.getProperty = catchAsync(async (req, res, next) => {
  const { idOrSlug } = req.params;
  const query = idOrSlug.match(/^[0-9a-fA-F]{24}$/) ? { _id: idOrSlug } : { slug: idOrSlug };

  const property = await Property.findOne(query)
    .populate('agent', 'name email phone avatar agentProfile role')
    .populate({
      path: 'reviews',
      match: { status: 'approved' },
      populate: { path: 'user', select: 'name avatar' },
      options: { sort: { createdAt: -1 }, limit: 10 },
    });

  if (!property) return next(new AppError('Property not found.', 404));

  // Increment views (fire and forget)
  Property.findByIdAndUpdate(property._id, { $inc: { views: 1 } }).exec();

  res.status(200).json({ status: 'success', data: { property } });
});

// POST /api/properties
exports.createProperty = catchAsync(async (req, res) => {
  const property = await Property.create({
    ...req.body,
    agent: req.user._id,
    location: { type: 'Point', coordinates: req.body.location.coordinates },
  });
  res.status(201).json({ status: 'success', data: { property } });
});

// PATCH /api/properties/:id
exports.updateProperty = catchAsync(async (req, res, next) => {
  const property = await Property.findById(req.params.id);
  if (!property) return next(new AppError('Property not found.', 404));

  const isOwner = property.agent.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== 'admin') {
    return next(new AppError('You do not have permission to edit this listing.', 403));
  }

  const updateData = { ...req.body };
  if (updateData.location?.coordinates) {
    updateData.location = { type: 'Point', coordinates: updateData.location.coordinates };
  }

  Object.assign(property, updateData);
  await property.save();

  res.status(200).json({ status: 'success', data: { property } });
});

// DELETE /api/properties/:id
exports.deleteProperty = catchAsync(async (req, res, next) => {
  const property = await Property.findById(req.params.id);
  if (!property) return next(new AppError('Property not found.', 404));

  const isOwner = property.agent.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== 'admin') {
    return next(new AppError('You do not have permission to delete this listing.', 403));
  }

  await property.deleteOne();
  res.status(204).json({ status: 'success', data: null });
});

// GET /api/properties/agent/:agentId
exports.getAgentListings = catchAsync(async (req, res) => {
  const properties = await Property.find({ agent: req.params.agentId, status: { $ne: 'archived' } }).sort(
    '-createdAt'
  );
  res.status(200).json({ status: 'success', results: properties.length, data: { properties } });
});

// GET /api/properties/featured
exports.getFeatured = catchAsync(async (req, res) => {
  const properties = await Property.find({ isFeatured: true, status: 'active' })
    .populate('agent', 'name avatar')
    .limit(8)
    .sort('-createdAt');
  res.status(200).json({ status: 'success', data: { properties } });
});

// POST /api/properties/:id/favorite
exports.toggleFavorite = catchAsync(async (req, res, next) => {
  const property = await Property.findById(req.params.id);
  if (!property) return next(new AppError('Property not found.', 404));

  const user = await User.findById(req.user._id);
  const idx = user.favorites.findIndex((f) => f.toString() === property._id.toString());

  let favorited;
  if (idx > -1) {
    user.favorites.splice(idx, 1);
    property.favoritesCount = Math.max(0, property.favoritesCount - 1);
    favorited = false;
  } else {
    user.favorites.push(property._id);
    property.favoritesCount += 1;
    favorited = true;
  }

  await Promise.all([user.save({ validateBeforeSave: false }), property.save({ validateBeforeSave: false })]);

  res.status(200).json({ status: 'success', data: { favorited, favoritesCount: property.favoritesCount } });
});

// GET /api/properties/me/favorites
exports.getMyFavorites = catchAsync(async (req, res) => {
  const user = await User.findById(req.user._id).populate({
    path: 'favorites',
    populate: { path: 'agent', select: 'name avatar' },
  });
  res.status(200).json({ status: 'success', data: { favorites: user.favorites } });
});
