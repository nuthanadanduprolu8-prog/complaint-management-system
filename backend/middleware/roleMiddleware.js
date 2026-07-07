const ApiError = require('../utils/ApiError');

// Usage: authorize('ADMIN'), authorize('ADMIN', 'AGENT'), etc.
const authorize = (...allowedRoles) => (req, res, next) => {
  if (!req.user) {
    throw new ApiError(401, 'Not authorized');
  }
  if (!allowedRoles.includes(req.user.role)) {
    throw new ApiError(403, `Role '${req.user.role}' is not permitted to perform this action`);
  }
  next();
};

module.exports = { authorize };
