# API Documentation

Base URL: `http://localhost:5000/api`
Auth: `Authorization: Bearer <token>` header (except register/login)

## Auth
| Method | Endpoint            | Access  | Description        |
|--------|----------------------|---------|---------------------|
| POST   | /auth/register       | Public  | Register as USER    |
| POST   | /auth/login          | Public  | Login               |
| GET    | /auth/profile        | Private | Get own profile     |
| PUT    | /auth/profile        | Private | Update own profile  |

## Complaints
| Method | Endpoint                | Access        | Description               |
|--------|--------------------------|---------------|----------------------------|
| POST   | /complaints              | USER          | Create complaint           |
| GET    | /complaints/mine         | USER          | List own complaints        |
| GET    | /complaints/assigned     | AGENT         | List assigned complaints   |
| GET    | /complaints              | ADMIN         | List all (filters, paged)  |
| GET    | /complaints/:id          | owner/agent/admin | Get one              |
| PUT    | /complaints/:id          | agent/admin   | Update status/notes        |
| DELETE | /complaints/:id          | owner/admin   | Delete (owner: pre-assign) |

## Admin
| Method | Endpoint                          | Description                  |
|--------|-----------------------------------|-------------------------------|
| GET    | /admin/users                       | List users (optional ?role=) |
| POST   | /admin/users                       | Create AGENT/ADMIN account   |
| PUT    | /admin/users/:id                  | Update / activate / role     |
| DELETE | /admin/users/:id                  | Delete user                  |
| GET    | /admin/agents                      | Agents + workload counts     |
| PUT    | /admin/complaints/:id/assign       | Assign agent to complaint    |

## Feedback
| Method | Endpoint             | Description                     |
|--------|-----------------------|----------------------------------|
| POST   | /feedback              | Submit feedback (owner, post-resolution) |
| GET    | /feedback/:complaintId | Get feedback for a complaint    |
| GET    | /feedback/all          | ADMIN: all feedback              |

## Analytics (ADMIN only)
| Method | Endpoint                          | Description             |
|--------|-------------------------------------|--------------------------|
| GET    | /analytics/summary                  | Dashboard counts         |
| GET    | /analytics/category-distribution    | Complaints by category   |
| GET    | /analytics/monthly-trends           | Last 12 months trend     |
| GET    | /analytics/agent-performance        | Per-agent stats + rating |

## Messages (chat)
| Method | Endpoint             | Description                          |
|--------|-----------------------|----------------------------------------|
| GET    | /messages/:complaintId | Chat history                          |
| POST   | /messages/:complaintId | Send message (REST fallback)          |

## Notifications
| Method | Endpoint                    | Description             |
|--------|------------------------------|--------------------------|
| GET    | /notifications                | List + unread count     |
| PUT    | /notifications/:id/read       | Mark one read           |
| PUT    | /notifications/read-all       | Mark all read           |

## Socket.IO events
Connect with `auth: { token }`.
- `joinComplaintRoom` / `leaveComplaintRoom` (emit, payload: complaintId)
- `sendMessage` (emit, payload: { complaintId, text })
- `newMessage` (listen)
- `typing` (emit/listen, payload: { complaintId, isTyping })
- `notification` (listen) — pushed automatically to a user's personal room on assignment/status change
