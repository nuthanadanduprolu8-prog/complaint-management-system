const express = require('express');
const router = express.Router();
const {
  getUsers,
  createStaffUser,
  updateUser,
  deleteUser,
  getAgentsWithWorkload,
  assignComplaint,
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { ROLES } = require('../config/constants');

router.use(protect, authorize(ROLES.ADMIN));

router.get('/users', getUsers);
router.post('/users', createStaffUser);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

router.get('/agents', getAgentsWithWorkload);
router.put('/complaints/:id/assign', assignComplaint);

module.exports = router;
