const Inquiry = require('../models/Inquiry');
const Property = require('../models/Property');
const { AppError, catchAsync } = require('../middleware/errorHandler');

// POST /api/inquiries
exports.createInquiry = catchAsync(async (req, res, next) => {
  const property = await Property.findById(req.body.property);
  if (!property) return next(new AppError('Property not found.', 404));

  const inquiry = await Inquiry.create({
    ...req.body,
    agent: property.agent,
    user: req.user._id,
    contactInfo: req.body.contactInfo || {
      name: req.user.name,
      email: req.user.email,
      phone: req.user.phone,
    },
  });

  Property.findByIdAndUpdate(property._id, { $inc: { inquiriesCount: 1 } }).exec();

  res.status(201).json({ status: 'success', data: { inquiry } });
});

// GET /api/inquiries/me  (as buyer)
exports.getMyInquiries = catchAsync(async (req, res) => {
  const inquiries = await Inquiry.find({ user: req.user._id })
    .populate('property', 'title images address price slug')
    .populate('agent', 'name avatar')
    .sort('-createdAt');
  res.status(200).json({ status: 'success', results: inquiries.length, data: { inquiries } });
});

// GET /api/inquiries/received  (as agent)
exports.getReceivedInquiries = catchAsync(async (req, res) => {
  const filter = { agent: req.user._id };
  if (req.query.status) filter.status = req.query.status;

  const inquiries = await Inquiry.find(filter)
    .populate('property', 'title images address price slug')
    .populate('user', 'name email phone avatar')
    .sort('-createdAt');
  res.status(200).json({ status: 'success', results: inquiries.length, data: { inquiries } });
});

// PATCH /api/inquiries/:id
exports.updateInquiry = catchAsync(async (req, res, next) => {
  const inquiry = await Inquiry.findById(req.params.id);
  if (!inquiry) return next(new AppError('Inquiry not found.', 404));

  if (inquiry.agent.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return next(new AppError('You do not have permission to update this inquiry.', 403));
  }

  const allowedFields = ['status', 'agentNotes', 'confirmedDate', 'isRead'];
  allowedFields.forEach((f) => {
    if (req.body[f] !== undefined) inquiry[f] = req.body[f];
  });

  await inquiry.save();
  res.status(200).json({ status: 'success', data: { inquiry } });
});
