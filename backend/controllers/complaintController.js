const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const Complaint = require('../models/Complaint');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');
const { notify } = require('../services/notificationService');
const { ROLES, COMPLAINT_STATUS } = require('../config/constants');

// @desc    Create a new complaint
// @route   POST /api/complaints
// @access  Private (USER)
const createComplaint = asyncHandler(async (req, res) => {
  const { title, description, category, priority, attachment } = req.body;

  const complaint = await Complaint.create({
    title,
    description,
    category,
    priority,
    attachment,
    user: req.user._id,
    statusHistory: [{ status: COMPLAINT_STATUS.SUBMITTED, changedBy: req.user._id }],
  });

  res.status(201).json({ success: true, message: 'Complaint submitted', data: { complaint } });
});

// @desc    Get complaints belonging to the logged-in user
// @route   GET /api/complaints/mine
// @access  Private (USER)
const getMyComplaints = asyncHandler(async (req, res) => {
  const complaints = await Complaint.find({ user: req.user._id })
    .populate('assignedAgent', 'name email')
    .sort('-createdAt');

  res.status(200).json({ success: true, data: { complaints } });
});

// @desc    Get complaints assigned to the logged-in agent
// @route   GET /api/complaints/assigned
// @access  Private (AGENT)
const getAssignedComplaints = asyncHandler(async (req, res) => {
  const complaints = await Complaint.find({ assignedAgent: req.user._id })
    .populate('user', 'name email phone')
    .sort('-createdAt');

  res.status(200).json({ success: true, data: { complaints } });
});

// @desc    Get all complaints (with optional filters) - admin/agent oversight
// @route   GET /api/complaints
// @access  Private (ADMIN)
const getAllComplaints = asyncHandler(async (req, res) => {
  const { status, category, priority, search, page = 1, limit = 20 } = req.query;

  const filter = {};
  if (status) filter.status = status;
  if (category) filter.category = category;
  if (priority) filter.priority = priority;
  if (search) filter.$text = { $search: search };

  const complaints = await Complaint.find(filter)
    .populate('user', 'name email')
    .populate('assignedAgent', 'name email')
    .sort('-createdAt')
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));

  const total = await Complaint.countDocuments(filter);

  res.status(200).json({
    success: true,
    data: { complaints, total, page: Number(page), pages: Math.ceil(total / Number(limit)) },
  });
});

// @desc    Get a single complaint by ID
// @route   GET /api/complaints/:id
// @access  Private (owner USER, assigned AGENT, or ADMIN)
const getComplaintById = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id)
    .populate('user', 'name email phone')
    .populate('assignedAgent', 'name email');

  if (!complaint) {
    throw new ApiError(404, 'Complaint not found');
  }

  const isOwner = complaint.user._id.toString() === req.user._id.toString();
  const isAssignedAgent =
    complaint.assignedAgent && complaint.assignedAgent._id.toString() === req.user._id.toString();
  const isAdmin = req.user.role === ROLES.ADMIN;

  if (!isOwner && !isAssignedAgent && !isAdmin) {
    throw new ApiError(403, 'You do not have access to this complaint');
  }

  res.status(200).json({ success: true, data: { complaint } });
});

// @desc    Update a complaint (status, resolution notes, agent updates progress)
// @route   PUT /api/complaints/:id
// @access  Private (assigned AGENT or ADMIN)
const updateComplaint = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    throw new ApiError(404, 'Complaint not found');
  }

  const isAssignedAgent =
    complaint.assignedAgent && complaint.assignedAgent.toString() === req.user._id.toString();
  const isAdmin = req.user.role === ROLES.ADMIN;

  if (!isAssignedAgent && !isAdmin) {
    throw new ApiError(403, 'Only the assigned agent or an admin can update this complaint');
  }

  const { status, resolutionNotes } = req.body;

  if (status && status !== complaint.status) {
    complaint.status = status;
    complaint.statusHistory.push({ status, changedBy: req.user._id });

    // Notify the complaint owner about status changes
    const owner = await User.findById(complaint.user);
    if (owner) {
      sendEmail({
        to: owner.email,
        subject: `Your complaint status changed to "${status}"`,
        html: `<p>Hi ${owner.name},</p><p>Your complaint "${complaint.title}" is now <strong>${status}</strong>.</p>`,
      });

      const io = req.app.get('io');
      await notify(io, {
        recipient: owner._id,
        type: status === COMPLAINT_STATUS.RESOLVED ? 'COMPLAINT_RESOLVED' : 'COMPLAINT_STATUS_CHANGED',
        title: `Complaint status: ${status}`,
        message: `Your complaint "${complaint.title}" is now ${status}.`,
        complaintId: complaint._id,
      });
    }
  }

  if (typeof resolutionNotes === 'string') {
    complaint.resolutionNotes = resolutionNotes;
  }

  await complaint.save();

  res.status(200).json({ success: true, message: 'Complaint updated', data: { complaint } });
});

// @desc    Delete a complaint
// @route   DELETE /api/complaints/:id
// @access  Private (owner USER before assignment, or ADMIN)
const deleteComplaint = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    throw new ApiError(404, 'Complaint not found');
  }

  const isOwner = complaint.user.toString() === req.user._id.toString();
  const isAdmin = req.user.role === ROLES.ADMIN;

  if (!isOwner && !isAdmin) {
    throw new ApiError(403, 'You do not have permission to delete this complaint');
  }

  if (isOwner && !isAdmin && complaint.status !== COMPLAINT_STATUS.SUBMITTED) {
    throw new ApiError(400, 'Complaint can only be deleted before it has been assigned');
  }

  await complaint.deleteOne();

  res.status(200).json({ success: true, message: 'Complaint deleted' });
});

module.exports = {
  createComplaint,
  getMyComplaints,
  getAssignedComplaints,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
};
