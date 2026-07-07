const { body } = require('express-validator');

const feedbackValidator = [
  body('complaintId').isMongoId().withMessage('Valid complaintId is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').optional().isString(),
];

module.exports = { feedbackValidator };
