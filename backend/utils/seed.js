// Populates the database with sample users and complaints for demo/testing.
// Run with: npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Complaint = require('../models/Complaint');
const { ROLES, COMPLAINT_STATUS, COMPLAINT_PRIORITY } = require('../config/constants');

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected. Clearing existing data...');

  await Promise.all([User.deleteMany({}), Complaint.deleteMany({})]);

  const admin = await User.create({
    name: 'System Admin',
    email: 'admin@complaints.com',
    password: 'Admin@123',
    role: ROLES.ADMIN,
  });

  const agent1 = await User.create({
    name: 'Agent Priya',
    email: 'agent1@complaints.com',
    password: 'Agent@123',
    role: ROLES.AGENT,
  });

  const agent2 = await User.create({
    name: 'Agent Rahul',
    email: 'agent2@complaints.com',
    password: 'Agent@123',
    role: ROLES.AGENT,
  });

  const user1 = await User.create({
    name: 'Anita Sharma',
    email: 'user1@complaints.com',
    password: 'User@123',
    phone: '9876543210',
    role: ROLES.USER,
  });

  const user2 = await User.create({
    name: 'Vikram Singh',
    email: 'user2@complaints.com',
    password: 'User@123',
    phone: '9123456780',
    role: ROLES.USER,
  });

  await Complaint.create([
    {
      title: 'Incorrect billing amount charged',
      description: 'I was charged twice for the same order placed last week.',
      category: 'Billing',
      priority: COMPLAINT_PRIORITY.HIGH,
      status: COMPLAINT_STATUS.ASSIGNED,
      user: user1._id,
      assignedAgent: agent1._id,
      statusHistory: [
        { status: COMPLAINT_STATUS.SUBMITTED },
        { status: COMPLAINT_STATUS.ASSIGNED },
      ],
    },
    {
      title: 'App crashes on login',
      description: 'The mobile app crashes every time I try to log in after the latest update.',
      category: 'Technical',
      priority: COMPLAINT_PRIORITY.URGENT,
      status: COMPLAINT_STATUS.IN_PROGRESS,
      user: user2._id,
      assignedAgent: agent2._id,
      statusHistory: [
        { status: COMPLAINT_STATUS.SUBMITTED },
        { status: COMPLAINT_STATUS.ASSIGNED },
        { status: COMPLAINT_STATUS.IN_PROGRESS },
      ],
    },
    {
      title: 'Delayed delivery of order',
      description: 'My order was supposed to arrive 3 days ago and there is no update.',
      category: 'Delivery',
      priority: COMPLAINT_PRIORITY.MEDIUM,
      status: COMPLAINT_STATUS.SUBMITTED,
      user: user1._id,
      statusHistory: [{ status: COMPLAINT_STATUS.SUBMITTED }],
    },
  ]);

  console.log('Seed data created successfully:');
  console.log('  Admin:  admin@complaints.com / Admin@123');
  console.log('  Agent:  agent1@complaints.com / Agent@123');
  console.log('  Agent:  agent2@complaints.com / Agent@123');
  console.log('  User:   user1@complaints.com / User@123');
  console.log('  User:   user2@complaints.com / User@123');

  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
