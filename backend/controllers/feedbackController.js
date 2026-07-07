const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const Feedback = require('../models/Feedback');
const Complaint = require('../models/Complaint');
const { COMPLAINT_STATUS } = require('../config/constants');

// @desc    Submit feedback for a resolved/closed complaint
// @route   POST /api/feedback
// @access  Private (USER - complaint owner)
const submitFeedback = asyncHandler(async (req, res) => {
  const { complaintId, rating, comment } = req.body;

  const complaint = await Complaint.findById(complaintId);
  if (!complaint) throw new ApiError(404, 'Complaint not found');

  if (complaint.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Only the complaint owner can submit feedback');
  }

  if (![COMPLAINT_STATUS.RESOLVED, COMPLAINT_STATUS.CLOSED].includes(complaint.status)) {
    throw new ApiError(400, 'Feedback can only be submitted after resolution');
  }

  const existing = await Feedback.findOne({ complaintId });
  if (existing) {
    throw new ApiError(409, 'Feedback has already been submitted for this complaint');
  }

  const feedback = await Feedback.create({
    complaintId,
    rating,
    comment,
    submittedBy: req.user._id,
  });

  // Auto-close the complaint once feedback is given
  complaint.status = COMPLAINT_STATUS.CLOSED;
  complaint.statusHistory.push({ status: COMPLAINT_STATUS.CLOSED, changedBy: req.user._id });
  await complaint.save();

  res.status(201).json({ success: true, message: 'Feedback submitted', data: { feedback } });
});

// @desc    Get feedback for a specific complaint
// @route   GET /api/feedback/:complaintId
// @access  Private (owner, assigned agent, or admin)
const getFeedback = asyncHandler(async (req, res) => {
  const feedback = await Feedback.findOne({ complaintId: req.params.complaintId }).populate(
    'submittedBy',
    'name'
  );

  if (!feedback) throw new ApiError(404, 'No feedback found for this complaint');

  res.status(200).json({ success: true, data: { feedback } });
});

// @desc    Get all feedback (admin oversight / agent performance)
// @route   GET /api/feedback
// @access  Private (ADMIN)
const getAllFeedback = asyncHandler(async (req, res) => {
  const feedback = await Feedback.find()
    .populate('submittedBy', 'name')
    .populate({ path: 'complaintId', select: 'title assignedAgent', populate: { path: 'assignedAgent', select: 'name' } })
    .sort('-createdAt');

  res.status(200).json({ success: true, data: { feedback } });
});

module.exports = { submitFeedback, getFeedback, getAllFeedback };
