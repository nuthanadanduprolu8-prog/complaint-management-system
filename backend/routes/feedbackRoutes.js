const express = require('express');
const router = express.Router();
const { submitFeedback, getFeedback, getAllFeedback } = require('../controllers/feedbackController');
const { feedbackValidator } = require('../validators/feedbackValidator');
const validateRequest = require('../middleware/validateRequest');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { ROLES } = require('../config/constants');

router.use(protect);

router.post('/', authorize(ROLES.USER), feedbackValidator, validateRequest, submitFeedback);
router.get('/all', authorize(ROLES.ADMIN), getAllFeedback);
router.get('/:complaintId', getFeedback);

module.exports = router;
