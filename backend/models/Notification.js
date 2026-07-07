const mongoose = require('mongoose');

// Persisted, per-user notifications. Delivered live via Socket.IO when created,
// and also fetchable on demand (e.g. on page load, or for a notification center).
const notificationSchema = new mongoose.Schema(
  {
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: {
      type: String,
      enum: [
        'COMPLAINT_ASSIGNED',
        'COMPLAINT_STATUS_CHANGED',
        'COMPLAINT_RESOLVED',
        'NEW_MESSAGE',
        'FEEDBACK_RECEIVED',
        'ACCOUNT_UPDATED',
      ],
      required: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    complaintId: { type: mongoose.Schema.Types.ObjectId, ref: 'Complaint', default: null },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

notificationSchema.index({ recipient: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
