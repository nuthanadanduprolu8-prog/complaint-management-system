const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const User = require('../models/User');
const Complaint = require('../models/Complaint');
const sendEmail = require('../utils/sendEmail');
const { notify } = require('../services/notificationService');
const { ROLES, COMPLAINT_STATUS } = require('../config/constants');

// @desc    Get all users (optionally filtered by role)
// @route   GET /api/admin/users?role=USER|AGENT|ADMIN
// @access  Private (ADMIN)
const getUsers = asyncHandler(async (req, res) => {
  const { role } = req.query;
  const filter = role ? { role } : {};
  const users = await User.find(filter).sort('-createdAt');
  res.status(200).json({ success: true, data: { users } });
});

// @desc    Create an agent or admin account
// @route   POST /api/admin/users
// @access  Private (ADMIN)
const createStaffUser = asyncHandler(async (req, res) => {
  const { name, email, password, phone, role } = req.body;

  if (![ROLES.AGENT, ROLES.ADMIN].includes(role)) {
    throw new ApiError(400, 'Role must be AGENT or ADMIN');
  }

  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(409, 'A user with this email already exists');
  }

  const user = await User.create({ name, email, password, phone, role });

  sendEmail({
    to: user.email,
    subject: 'Your Complaint Management System staff account',
    html: `<p>Hi ${user.name},</p><p>An account has been created for you with the role <strong>${role}</strong>.</p>`,
  });

  res.status(201).json({ success: true, data: { user: user.toSafeObject() } });
});

// @desc    Activate/deactivate a user, or change role
// @route   PUT /api/admin/users/:id
// @access  Private (ADMIN)
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');

  const { isActive, role, name, phone } = req.body;

  if (typeof isActive === 'boolean') user.isActive = isActive;
  if (role && Object.values(ROLES).includes(role)) user.role = role;
  if (name) user.name = name;
  if (phone) user.phone = phone;

  await user.save();

  res.status(200).json({ success: true, data: { user: user.toSafeObject() } });
});

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private (ADMIN)
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new ApiError(404, 'User not found');

  await user.deleteOne();
  res.status(200).json({ success: true, message: 'User deleted' });
});

// @desc    Get all agents with their active complaint counts (for assignment UI)
// @route   GET /api/admin/agents
// @access  Private (ADMIN)
const getAgentsWithWorkload = asyncHandler(async (req, res) => {
  const agents = await User.find({ role: ROLES.AGENT }).lean();

  const agentsWithWorkload = await Promise.all(
    agents.map(async (agent) => {
      const activeCount = await Complaint.countDocuments({
        assignedAgent: agent._id,
        status: { $in: [COMPLAINT_STATUS.ASSIGNED, COMPLAINT_STATUS.IN_PROGRESS] },
      });
      const resolvedCount = await Complaint.countDocuments({
        assignedAgent: agent._id,
        status: { $in: [COMPLAINT_STATUS.RESOLVED, COMPLAINT_STATUS.CLOSED] },
      });
      return { ...agent, activeComplaints: activeCount, resolvedComplaints: resolvedCount };
    })
  );

  res.status(200).json({ success: true, data: { agents: agentsWithWorkload } });
});

// @desc    Assign (or reassign) a complaint to an agent
// @route   PUT /api/admin/complaints/:id/assign
// @access  Private (ADMIN)
const assignComplaint = asyncHandler(async (req, res) => {
  const { agentId } = req.body;

  const agent = await User.findOne({ _id: agentId, role: ROLES.AGENT });
  if (!agent) throw new ApiError(404, 'Agent not found');

  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) throw new ApiError(404, 'Complaint not found');

  complaint.assignedAgent = agent._id;
  complaint.status = COMPLAINT_STATUS.ASSIGNED;
  complaint.statusHistory.push({ status: COMPLAINT_STATUS.ASSIGNED, changedBy: req.user._id });
  await complaint.save();

  sendEmail({
    to: agent.email,
    subject: 'A new complaint has been assigned to you',
    html: `<p>Hi ${agent.name},</p><p>Complaint "${complaint.title}" has been assigned to you.</p>`,
  });

  const io = req.app.get('io');
  await notify(io, {
    recipient: agent._id,
    type: 'COMPLAINT_ASSIGNED',
    title: 'New complaint assigned to you',
    message: `"${complaint.title}" has been assigned to you.`,
    complaintId: complaint._id,
  });
  await notify(io, {
    recipient: complaint.user,
    type: 'COMPLAINT_STATUS_CHANGED',
    title: 'Your complaint has been assigned',
    message: `"${complaint.title}" is now assigned to an agent and will be worked on shortly.`,
    complaintId: complaint._id,
  });

  res.status(200).json({ success: true, message: 'Complaint assigned', data: { complaint } });
});

module.exports = {
  getUsers,
  createStaffUser,
  updateUser,
  deleteUser,
  getAgentsWithWorkload,
  assignComplaint,
};
