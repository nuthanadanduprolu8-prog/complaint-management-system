const asyncHandler = require('../utils/asyncHandler');
const Complaint = require('../models/Complaint');
const User = require('../models/User');
const Feedback = require('../models/Feedback');
const { ROLES, COMPLAINT_STATUS } = require('../config/constants');

// @desc    Dashboard summary counts
// @route   GET /api/analytics/summary
// @access  Private (ADMIN)
const getSummary = asyncHandler(async (req, res) => {
  const [totalUsers, totalAgents, totalComplaints, resolvedComplaints, pendingComplaints] =
    await Promise.all([
      User.countDocuments({ role: ROLES.USER }),
      User.countDocuments({ role: ROLES.AGENT }),
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: { $in: [COMPLAINT_STATUS.RESOLVED, COMPLAINT_STATUS.CLOSED] } }),
      Complaint.countDocuments({
        status: { $in: [COMPLAINT_STATUS.SUBMITTED, COMPLAINT_STATUS.ASSIGNED, COMPLAINT_STATUS.IN_PROGRESS] },
      }),
    ]);

  res.status(200).json({
    success: true,
    data: { totalUsers, totalAgents, totalComplaints, resolvedComplaints, pendingComplaints },
  });
});

// @desc    Complaint counts grouped by category
// @route   GET /api/analytics/category-distribution
// @access  Private (ADMIN)
const getCategoryDistribution = asyncHandler(async (req, res) => {
  const distribution = await Complaint.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $project: { category: '$_id', count: 1, _id: 0 } },
    { $sort: { count: -1 } },
  ]);

  res.status(200).json({ success: true, data: { distribution } });
});

// @desc    Monthly complaint trends for the last 12 months
// @route   GET /api/analytics/monthly-trends
// @access  Private (ADMIN)
const getMonthlyTrends = asyncHandler(async (req, res) => {
  const twelveMonthsAgo = new Date();
  twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 11);
  twelveMonthsAgo.setDate(1);
  twelveMonthsAgo.setHours(0, 0, 0, 0);

  const trends = await Complaint.aggregate([
    { $match: { createdAt: { $gte: twelveMonthsAgo } } },
    {
      $group: {
        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  res.status(200).json({ success: true, data: { trends } });
});

// @desc    Agent performance (resolved counts, avg feedback rating)
// @route   GET /api/analytics/agent-performance
// @access  Private (ADMIN)
const getAgentPerformance = asyncHandler(async (req, res) => {
  const agents = await User.find({ role: ROLES.AGENT }).lean();

  const performance = await Promise.all(
    agents.map(async (agent) => {
      const resolvedCount = await Complaint.countDocuments({
        assignedAgent: agent._id,
        status: { $in: [COMPLAINT_STATUS.RESOLVED, COMPLAINT_STATUS.CLOSED] },
      });
      const activeCount = await Complaint.countDocuments({
        assignedAgent: agent._id,
        status: { $in: [COMPLAINT_STATUS.ASSIGNED, COMPLAINT_STATUS.IN_PROGRESS] },
      });

      const complaintIds = await Complaint.find({ assignedAgent: agent._id }).distinct('_id');
      const feedbackAgg = await Feedback.aggregate([
        { $match: { complaintId: { $in: complaintIds } } },
        { $group: { _id: null, avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
      ]);

      return {
        agentId: agent._id,
        name: agent.name,
        email: agent.email,
        resolvedCount,
        activeCount,
        avgRating: feedbackAgg[0] ? Number(feedbackAgg[0].avgRating.toFixed(2)) : null,
        feedbackCount: feedbackAgg[0]?.count || 0,
      };
    })
  );

  res.status(200).json({ success: true, data: { performance } });
});

module.exports = { getSummary, getCategoryDistribution, getMonthlyTrends, getAgentPerformance };
