# ComplaintDesk — Online Complaint Registration and Management System

A full MERN stack complaint management platform with three roles (User, Agent, Admin),
real-time chat and notifications via Socket.IO, JWT auth, and a Material UI + Bootstrap frontend
with light/dark theming.

## Structure
- `backend/` — Node.js + Express + MongoDB (Mongoose) REST API + Socket.IO
- `frontend/` — React (CRA) + MUI v5 + Bootstrap + Context API

## Quick Start

### Backend
```bash
cd backend
cp .env.example .env      # then edit MONGO_URI, JWT_SECRET, SMTP creds
npm install
npm run seed               # optional: creates demo admin/agent/user accounts
npm run dev                 # http://localhost:5000
```

### Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm start                   # http://localhost:3000
```

### Demo accounts (after `npm run seed`)
| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| Admin | admin@complaints.com   | Admin@123 |
| Agent | agent1@complaints.com  | Agent@123 |
| Agent | agent2@complaints.com  | Agent@123 |
| User  | user1@complaints.com   | User@123  |
| User  | user2@complaints.com   | User@123  |

## What's implemented (Module 1 additions on top of the base system)
- Sticky header, collapsible sidebar, breadcrumbs, footer
- Real-time notification bell (Socket.IO + persisted `Notification` model/API)
- Light/dark theme toggle (persisted to localStorage)
- Polished 403 / 404 / 500 pages + a React ErrorBoundary
- Reusable `EmptyState` / `LoadingScreen` components

## Notes on scope
Chart.js is used for analytics charts (Bar/Line) rather than Recharts — functionally
equivalent, swap is straightforward if you'd like it done in a later pass.
Nodemailer will log-and-skip (not crash) if SMTP env vars aren't set, so the app runs
fully without real email credentials during development.

## API Documentation
See `API_DOCUMENTATION.md`. A ready-to-import Postman collection is in `postman_collection.json`.
