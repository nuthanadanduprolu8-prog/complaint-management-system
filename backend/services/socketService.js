const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Message = require('../models/Message');
const Complaint = require('../models/Complaint');

// Sets up all Socket.IO event handling for real-time chat and live updates.
const initSocket = (io) => {
  // Authenticate socket connections using the same JWT used for REST calls
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error('Authentication token missing'));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);
      if (!user || !user.isActive) return next(new Error('Invalid or inactive user'));

      socket.user = user;
      next();
    } catch (err) {
      next(new Error('Authentication failed'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.user.name} (${socket.user.role})`);

    // Every user automatically joins a personal room so notificationService
    // can push events straight to them regardless of which page they're on.
    socket.join(`user:${socket.user._id}`);

    // Join a room scoped to a specific complaint's chat thread
    socket.on('joinComplaintRoom', async (complaintId) => {
      const complaint = await Complaint.findById(complaintId);
      if (!complaint) return;

      const isOwner = complaint.user.toString() === socket.user._id.toString();
      const isAssignedAgent =
        complaint.assignedAgent && complaint.assignedAgent.toString() === socket.user._id.toString();
      const isAdmin = socket.user.role === 'ADMIN';

      if (isOwner || isAssignedAgent || isAdmin) {
        socket.join(`complaint:${complaintId}`);
      }
    });

    socket.on('leaveComplaintRoom', (complaintId) => {
      socket.leave(`complaint:${complaintId}`);
    });

    // Real-time chat message
    socket.on('sendMessage', async ({ complaintId, text }) => {
      try {
        const complaint = await Complaint.findById(complaintId);
        if (!complaint) return;

        const isOwner = complaint.user.toString() === socket.user._id.toString();
        const isAssignedAgent =
          complaint.assignedAgent && complaint.assignedAgent.toString() === socket.user._id.toString();

        if (!isOwner && !isAssignedAgent) return;

        const message = await Message.create({
          complaintId,
          senderId: socket.user._id,
          senderRole: socket.user.role,
          text,
        });

        io.to(`complaint:${complaintId}`).emit('newMessage', message);
      } catch (err) {
        socket.emit('errorMessage', 'Failed to send message');
      }
    });

    // Typing indicator
    socket.on('typing', ({ complaintId, isTyping }) => {
      socket.to(`complaint:${complaintId}`).emit('userTyping', {
        userId: socket.user._id,
        name: socket.user.name,
        isTyping,
      });
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.user?.name}`);
    });
  });
};

module.exports = initSocket;
