// Central mapping of complaint status -> MUI color for chips/badges across the app
export const STATUS_COLOR_MAP = {
  Submitted: 'info',
  Assigned: 'warning',
  'In Progress': 'secondary',
  Resolved: 'success',
  Closed: 'default',
};

export const PRIORITY_COLOR_MAP = {
  Low: 'default',
  Medium: 'info',
  High: 'warning',
  Urgent: 'error',
};

export const getStatusColor = (status) => STATUS_COLOR_MAP[status] || 'default';
export const getPriorityColor = (priority) => PRIORITY_COLOR_MAP[priority] || 'default';
