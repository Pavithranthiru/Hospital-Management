# Hospital Health Management System (MERN)

A simple, resume-ready full‑stack project with Users (JWT auth), Patients, Doctors, and Appointments.
- Backend: Express + MongoDB (Mongoose)
- Frontend: React (Vite)
- Auth: JWT, seeded admin

## 📦 Folder Structure
```
hospital-health-management/
  server/   # Express API
  client/   # React app
```

## 🚀 Quick Start

### 1) Prerequisites
- Node.js 18+ and npm
- MongoDB running locally (or MongoDB Atlas URI)

### 2) Setup the API (server)
```bash
cd server
cp .env.example .env   # edit if needed
npm install
npm run seed           # creates Admin user: admin@example.com / Admin@123
npm run dev            # starts on http://localhost:5000
```
You should see: `Hospital Health Management API ✅` when you open the URL.

### 3) Setup the Frontend (client)
Open a new terminal:
```bash
cd client
npm install
# If your API is NOT on http://localhost:5000, create .env file with:
# VITE_API=http://localhost:5000
npm run dev            # Vite on http://localhost:5173
```

### 4) Log in
Open `http://localhost:5173` and login using:
```
Email:    admin@example.com
Password: Admin@123
```

### 🧪 Test the API quickly (optional)
```bash
curl http://localhost:5000/
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json"   -d '{"email":"admin@example.com","password":"Admin@123"}'
```

### 📝 Features implemented
- JWT auth (login), role field stored for future use
- CRUD: Patients, Doctors
- CRUD: Appointments (patient ↔ doctor, datetime, reason, status)
- React dashboard with simple UI, protected after login

### 📚 Useful endpoints
- `POST /api/auth/login`
- `GET/POST/PUT/DELETE /api/patients`
- `GET/POST/PUT/DELETE /api/doctors`
- `GET/POST/PUT/DELETE /api/appointments`

### 🔒 Notes
- Never commit real secrets. This project uses `.env.example` for guidance.
- For deployment (optional), host server (Railway/Render) and client (Vercel/Netlify). Set `VITE_API` accordingly.

### 🧾 Add to Resume (example bullet points)
- Built a MERN Hospital Health Management System with JWT authentication and role-based access.
- Implemented RESTful APIs for Patients, Doctors, and Appointments using Express and MongoDB.
- Designed a React dashboard to manage records and schedule appointments.
- Wrote seed scripts, environment configuration, and documentation for smooth setup.

Good luck!
