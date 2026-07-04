const express = require('express');
const User = require('../models/User');
const { protect, restrictTo } = require('../middleware/auth');
const { catchAsync, AppError } = require('../middleware/errorHandler');

const router = express.Router();

router.use(protect, restrictTo('admin'));

router.get(
  '/',
  catchAsync(async (req, res) => {
    const users = await User.find().select('-password');
    res.status(200).json({ status: 'success', results: users.length, data: { users } });
  })
);

router.patch(
  '/:id/role',
  catchAsync(async (req, res, next) => {
    const { role } = req.body;
    if (!['user', 'agent', 'admin'].includes(role)) {
      return next(new AppError('Invalid role.', 400));
    }
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
    res.status(200).json({ status: 'success', data: { user } });
  })
);

router.patch(
  '/:id/deactivate',
  catchAsync(async (req, res) => {
    const user = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true }).select(
      '-password'
    );
    res.status(200).json({ status: 'success', data: { user } });
  })
);

module.exports = router;
