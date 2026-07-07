const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const generateToken = require('../utils/generateToken');
const sendEmail = require('../utils/sendEmail');
const User = require('../models/User');
const { ROLES } = require('../config/constants');

// @desc    Register a new user (default role USER; ADMIN can create AGENT/ADMIN via admin routes)
// @route   POST /api/auth/register
// @access  Public
const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  // Public registration is always a USER; role escalation happens via admin-only endpoints
  const user = await User.create({ name, email, password, phone, role: ROLES.USER });

  const token = generateToken(user._id, user.role);

  sendEmail({
    to: user.email,
    subject: 'Welcome to the Complaint Management System',
    html: `<p>Hi ${user.name},</p><p>Your account has been created successfully.</p>`,
  });

  res.status(201).json({
    success: true,
    message: 'Registration successful',
    data: { user: user.toSafeObject(), token },
  });
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    throw new ApiError(401, 'Invalid email or password');
  }

  if (!user.isActive) {
    throw new ApiError(403, 'This account has been deactivated. Contact an administrator.');
  }

  const token = generateToken(user._id, user.role);

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: { user: user.toSafeObject(), token },
  });
});

// @desc    Get logged-in user's profile
// @route   GET /api/auth/profile
// @access  Private
const getProfile = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, data: { user: req.user.toSafeObject() } });
});

// @desc    Update logged-in user's profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone } = req.body;

  if (name) req.user.name = name;
  if (phone) req.user.phone = phone;

  await req.user.save();

  res.status(200).json({ success: true, data: { user: req.user.toSafeObject() } });
});

module.exports = { register, login, getProfile, updateProfile };
