const ROLES = Object.freeze({
  USER: 'USER',
  AGENT: 'AGENT',
  ADMIN: 'ADMIN',
});

const COMPLAINT_STATUS = Object.freeze({
  SUBMITTED: 'Submitted',
  ASSIGNED: 'Assigned',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
  CLOSED: 'Closed',
});

const COMPLAINT_PRIORITY = Object.freeze({
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  URGENT: 'Urgent',
});

module.exports = { ROLES, COMPLAINT_STATUS, COMPLAINT_PRIORITY };
