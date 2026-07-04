const express = require('express');
const inquiryController = require('../controllers/inquiryController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { inquirySchema } = require('../utils/validators');

const router = express.Router();

router.use(protect);

router.post('/', validate(inquirySchema), inquiryController.createInquiry);
router.get('/me', inquiryController.getMyInquiries);
router.get('/received', inquiryController.getReceivedInquiries);
router.patch('/:id', inquiryController.updateInquiry);

module.exports = router;
