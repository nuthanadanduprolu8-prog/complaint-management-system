const { body } = require('express-validator');
const { COMPLAINT_PRIORITY } = require('../config/constants');

const createComplaintValidator = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category')
    .isIn(['Billing', 'Technical', 'Service Quality', 'Product', 'Delivery', 'Other'])
    .withMessage('Invalid category'),
  body('priority')
    .optional()
    .isIn(Object.values(COMPLAINT_PRIORITY))
    .withMessage('Invalid priority'),
];

const updateComplaintValidator = [
  body('status').optional().isString(),
  body('resolutionNotes').optional().isString(),
  body('assignedAgent').optional().isMongoId().withMessage('assignedAgent must be a valid user id'),
];

module.exports = { createComplaintValidator, updateComplaintValidator };
