const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getMyComplaints,
  getAssignedComplaints,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
} = require('../controllers/complaintController');
const {
  createComplaintValidator,
  updateComplaintValidator,
} = require('../validators/complaintValidator');
const validateRequest = require('../middleware/validateRequest');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { ROLES } = require('../config/constants');

router.use(protect);

router.post('/', authorize(ROLES.USER), createComplaintValidator, validateRequest, createComplaint);
router.get('/mine', authorize(ROLES.USER), getMyComplaints);
router.get('/assigned', authorize(ROLES.AGENT), getAssignedComplaints);
router.get('/', authorize(ROLES.ADMIN), getAllComplaints);
router.get('/:id', getComplaintById);
router.put(
  '/:id',
  authorize(ROLES.AGENT, ROLES.ADMIN),
  updateComplaintValidator,
  validateRequest,
  updateComplaint
);
router.delete('/:id', deleteComplaint);

module.exports = router;
