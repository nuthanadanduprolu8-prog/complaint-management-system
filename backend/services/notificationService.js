const Notification = require('../models/Notification');

// Centralized helper so every controller creates + emits notifications the same way.
// This is the "reusable service" layer requested: controllers never touch sockets
// or the Notification model directly, they just call notify(...).
const notify = async (io, { recipient, type, title, message, complaintId = null }) => {
  const notification = await Notification.create({ recipient, type, title, message, complaintId });

  if (io) {
    io.to(`user:${recipient}`).emit('notification', notification);
  }

  return notification;
};

module.exports = { notify };
