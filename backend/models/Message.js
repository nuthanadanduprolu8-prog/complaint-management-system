const mongoose = require('mongoose');
const { ROLES } = require('../config/constants');

const messageSchema = new mongoose.Schema(
  {
    complaintId: { type: mongoose.Schema.Types.ObjectId, ref: 'Complaint', required: true },
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    senderRole: { type: String, enum: Object.values(ROLES), required: true },
    text: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

messageSchema.index({ complaintId: 1, timestamp: 1 });

module.exports = mongoose.model('Message', messageSchema);
