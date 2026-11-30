# Secure Connect and Communication Platform

A Node.js backend with JWT authentication, a protected Notes API, role-based access control (RBAC), EventEmitter logging, and real-time chat using Socket.IO.

## Features
- Signup and login with `bcrypt` password hashing
- Stateless JWT authentication (`httpOnly` cookie or `Authorization: Bearer <token>` header)
- Protected Notes CRUD API (users can only access and manage their own notes)
- Role-Based Access Control (Admin-only routes)
- Real-time bidirectional chat with rooms using `Socket.IO`
- Event-driven logging via Node.js `EventEmitter` for signups, logins, notes, and chat activity

## Tech Stack
Node.js, Express.js, MongoDB (Mongoose), JWT (`jsonwebtoken`), `bcrypt`, `Socket.IO`, `dotenv`

## Setup
```bash
npm install
```

Create a `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/secure_connect_db
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d
```

Run the server:
```bash
npm run dev
# or
npm start
```

Chat client URL: `http://localhost:5000/chat.html`

## Main Endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/signup` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Authenticated User |
| GET / POST | `/api/notes` | Authenticated User |
| GET / PUT / DELETE | `/api/notes/:id` | Note Owner / Admin |
| GET | `/api/admin/users` | Admin Only |
| GET | `/api/notes/all` | Admin Only |

## Screenshots
- `SUBHRANIL SIDE WEBPAGE.jpg` — Real-time chat client from Subhranil's browser window
- `ROHAN SIDE WEBPAGE.jpg` — Real-time chat client from Rohan's browser window
- `VS TERMINAL SHOWING WHATS HAPPENING.jpg` — Server console showing EventEmitter logs and Socket.IO chat activity

## Author
**Subhranil Dutta** (Roll No: 2501730179) — Web Dev III, Lab 4
