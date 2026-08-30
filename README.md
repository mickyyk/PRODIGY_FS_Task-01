# Task-01: Secure User Authentication System (MERN)

A full-stack authentication system with signup, login, JWT sessions stored in httpOnly cookies,
bcrypt password hashing, protected routes, and role-based access control.

## Stack
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs, express-validator
- Frontend: React (Vite), React Router, Axios

## Features
- Register / Login / Logout
- Passwords hashed with bcrypt (12 salt rounds) before saving
- JWT issued on login/register, stored in an httpOnly, sameSite cookie (mitigates XSS token theft)
- `protect` middleware guards private API routes
- `authorize('admin')` middleware for role-based access control
- Frontend `ProtectedRoute` component redirects unauthenticated users to `/login`
- Server-side validation (express-validator) + client-side required fields

## Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env: set MONGO_URI (local or MongoDB Atlas) and a strong JWT_SECRET
npm run dev
```
Backend runs on `http://localhost:5000`.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`.

## API Endpoints
| Method | Endpoint             | Access        | Description                |
|--------|-----------------------|---------------|----------------------------|
| POST   | /api/auth/register     | Public        | Create account             |
| POST   | /api/auth/login        | Public        | Log in, sets auth cookie   |
| POST   | /api/auth/logout       | Public        | Clears auth cookie         |
| GET    | /api/auth/me           | Private       | Get current logged-in user |
| GET    | /api/auth/admin-only   | Admin only    | Example role-gated route   |

## Making a user an admin
By default every new user has `role: "user"`. To test role-based access, manually update a user's
`role` field to `"admin"` in MongoDB (e.g. via MongoDB Compass or the mongo shell):
```js
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```

## Notes
- Passwords are never returned in API responses (`select: false` on the schema field).
- To use MongoDB Atlas instead of local MongoDB, just paste your Atlas connection string into `MONGO_URI`.
- For production, set `NODE_ENV=production` so cookies are marked `secure` (HTTPS only).
