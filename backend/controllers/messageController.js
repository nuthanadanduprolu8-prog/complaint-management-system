const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const Message = require('../models/Message');
const Complaint = require('../models/Complaint');

// @desc    Get chat history for a complaint
// @route   GET /api/messages/:complaintId
// @access  Private (owner, assigned agent, or admin)
const getMessages = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.complaintId);
  if (!complaint) throw new ApiError(404, 'Complaint not found');

  const isOwner = complaint.user.toString() === req.user._id.toString();
  const isAssignedAgent =
    complaint.assignedAgent && complaint.assignedAgent.toString() === req.user._id.toString();
  const isAdmin = req.user.role === 'ADMIN';

  if (!isOwner && !isAssignedAgent && !isAdmin) {
    throw new ApiError(403, 'You do not have access to this chat');
  }

  const messages = await Message.find({ complaintId: req.params.complaintId }).sort('timestamp');
  res.status(200).json({ success: true, data: { messages } });
});

// @desc    Send a message (REST fallback; Socket.IO is the primary real-time path)
// @route   POST /api/messages/:complaintId
// @access  Private (owner or assigned agent)
const sendMessage = asyncHandler(async (req, res) => {
  const { text } = req.body;
  const complaint = await Complaint.findById(req.params.complaintId);
  if (!complaint) throw new ApiError(404, 'Complaint not found');

  const isOwner = complaint.user.toString() === req.user._id.toString();
  const isAssignedAgent =
    complaint.assignedAgent && complaint.assignedAgent.toString() === req.user._id.toString();

  if (!isOwner && !isAssignedAgent) {
    throw new ApiError(403, 'Only the complaint owner or assigned agent can send messages');
  }

  const message = await Message.create({
    complaintId: complaint._id,
    senderId: req.user._id,
    senderRole: req.user.role,
    text,
  });

  const io = req.app.get('io');
  if (io) io.to(`complaint:${complaint._id}`).emit('newMessage', message);

  res.status(201).json({ success: true, data: { message } });
});

module.exports = { getMessages, sendMessage };
