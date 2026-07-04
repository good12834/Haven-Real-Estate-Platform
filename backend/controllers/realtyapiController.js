const RealtyAPI = require('../services/realtyapi');
const { AppError, catchAsync } = require('../middleware/errorHandler');

const api = new RealtyAPI(process.env.REALTYAPI_KEY);

exports.searchProperties = catchAsync(async (req, res, next) => {
  const { provider = RealtyAPI.PROVIDERS.REALTOR, location, lat, lng, ...opts } = req.query;
  if (!location && (!lat || !lng)) {
    return next(new AppError('Provide either a location or lat/lng coordinates.', 400));
  }
  const data = location
    ? await api.searchByLocation(provider, location, opts)
    : await api.searchByCoordinates(provider, lat, lng, opts);
  res.json({ status: 'success', source: provider, ...data });
});

exports.getPropertyDetails = catchAsync(async (req, res, next) => {
  const { provider = RealtyAPI.PROVIDERS.REALTOR } = req.query;
  const { propertyId } = req.params;
  if (!propertyId) return next(new AppError('Property ID is required.', 400));
  const data = await api.propertyDetails(provider, propertyId);
  res.json({ status: 'success', source: provider, ...data });
});

exports.autocomplete = catchAsync(async (req, res, next) => {
  const { provider = RealtyAPI.PROVIDERS.REALTOR, query } = req.query;
  if (!query) return next(new AppError('Query parameter is required.', 400));
  const data = await api.autocomplete(provider, query);
  res.json({ status: 'success', source: provider, ...data });
});

exports.overview = catchAsync(async (req, res, next) => {
  const { provider = RealtyAPI.PROVIDERS.REALTOR, location } = req.query;
  if (!location) return next(new AppError('Location parameter is required.', 400));
  const data = await api.marketOverview(provider, location);
  res.json({ status: 'success', source: provider, ...data });
});
