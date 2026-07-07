const express = require('express');
const router = express.Router();
const {
  getSummary,
  getCategoryDistribution,
  getMonthlyTrends,
  getAgentPerformance,
} = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { ROLES } = require('../config/constants');

router.use(protect, authorize(ROLES.ADMIN));

router.get('/summary', getSummary);
router.get('/category-distribution', getCategoryDistribution);
router.get('/monthly-trends', getMonthlyTrends);
router.get('/agent-performance', getAgentPerformance);

module.exports = router;
