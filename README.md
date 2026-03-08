# AlumNet – University Alumni Networking Portal

A complete full-stack web application where students and alumni can connect, network, and discover opportunities.

## Tech Stack
- **Frontend:** React + Vite
- **Backend:** Node.js + Express
- **Database:** MongoDB + Mongoose
- **Auth:** JWT + bcryptjs password hashing

## Project Structure

```text
alumnet/
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── index.js
│   ├── .env.example
│   └── package.json
└── README.md
```

## Implemented Features

### 1) User Authentication
- Student/Alumni registration
- Login/logout
- Password hashing via bcryptjs
- JWT token auth middleware

### 2) User Profile
- Photo URL, name, university, department, graduation year
- Job title, company, skills, bio
- Profile view/update endpoints

### 3) Networking
- Alumni/admin can create job posts
- Students can apply for jobs
- Send/respond to connection requests

### 4) Messaging
- Private one-to-one messaging API
- Fetch conversation between two users

### 5) Admin Panel
- Admin-protected routes
- View users
- Block/delete users
- View/manage jobs

### 6) Dashboard
- Recent alumni list
- Latest jobs
- Suggested connections

### 7) Database Schemas
- `User`
- `Job`
- `Message`
- `Connection`

### 8) UI Pages
- Home
- Register
- Login
- User Dashboard
- Profile
- Job Board
- Admin Dashboard

### 9) REST API Routes
- `/api/auth`
- `/api/profile`
- `/api/jobs`
- `/api/messages`
- `/api/connections`
- `/api/admin`

### 10) Extra
- Clean responsive UI
- Modular folder structure
- Inline comments kept lightweight for clarity in controllers and middleware design

## Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB local instance or MongoDB Atlas URI

### Backend setup
```bash
cd server
cp .env.example .env
npm install
npm run dev
```

### Frontend setup
```bash
cd client
npm install
npm run dev
```

### Common startup fix (Mongo URI undefined)
If you see `MongoDB connection failed: ... uri ... got "undefined"`, create `server/.env` first:

```bash
cd server
cp .env.example .env
```

The server now also falls back to `mongodb://127.0.0.1:27017/alumnet` when `MONGO_URI` is missing.

The frontend runs on `http://localhost:5173` and expects backend API on `http://localhost:5000/api`.

## Run Step-by-Step
1. Start MongoDB (`mongod`) or ensure Atlas URI works.
2. Configure backend env in `server/.env`.
3. Start backend with `npm run dev` from `server`.
4. Start frontend with `npm run dev` from `client`.
5. Open app at `http://localhost:5173`.
6. Register as student or alumni and begin networking.

## API Quick Reference

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Profile
- `GET /api/profile/me` (auth)
- `PUT /api/profile/me` (auth)
- `GET /api/profile/recent-alumni`

### Jobs
- `GET /api/jobs`
- `POST /api/jobs` (auth, alumni/admin)
- `POST /api/jobs/:id/apply` (auth)
- `DELETE /api/jobs/:id` (auth owner/admin)

### Messaging
- `POST /api/messages` (auth)
- `GET /api/messages/:userId` (auth)

### Connections
- `POST /api/connections` (auth)
- `PATCH /api/connections/:id/respond` (auth)
- `GET /api/connections/suggested/list` (auth)

### Admin
- `GET /api/admin/users` (admin)
- `PATCH /api/admin/users/:id/block` (admin)
- `DELETE /api/admin/users/:id` (admin)
- `GET /api/admin/jobs` (admin)
