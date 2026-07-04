const express = require('express');
const authController = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { registerSchema, loginSchema, updateMeSchema } = require('../utils/validators');

const router = express.Router();

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.post('/logout', authController.logout);

router.use(protect); // everything below requires authentication

router.get('/me', authController.getMe);
router.patch('/me', validate(updateMeSchema), authController.updateMe);
router.patch('/update-password', authController.updatePassword);

module.exports = router;
