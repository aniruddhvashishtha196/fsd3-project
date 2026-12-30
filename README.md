# Student Management System

A full-stack Student CRUD application built with React + Vite + Tailwind CSS, Express, and MongoDB.

## Features
- Dashboard with student and branch totals
- Create, list, search, edit, and delete student records
- MongoDB persistence through Mongoose
- API validation and readable error responses
- Responsive layout
- Health-check endpoint

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- MongoDB Atlas account or local MongoDB

## Project structure
```text
student-management-system/
├── backend/
│   ├── config/db.js
│   ├── middleware/errorHandler.js
│   ├── models/Student.js
│   ├── routes/student.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── app.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── layouts/
    │   ├── pages/
    │   ├── services/
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    └── vite.config.js
```

## 1. Configure MongoDB
1. Create a MongoDB database named `studentDB` (or choose another database name).
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `MONGO_URI` to your MongoDB connection string. Replace the username/password placeholders. URL-encode special characters in the password.
4. Keep `.env` private; never commit it to GitHub.

Example:
```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/studentDB?retryWrites=true&w=majority
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
```

## 2. Start the backend
```bash
cd backend
npm install
npm run dev
```
Backend runs at `http://localhost:5000`.
Check `http://localhost:5000/health`.

## 3. Start the frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Copy `frontend/.env.example` to `frontend/.env` and set:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```
Then run:
```bash
npm run dev
```
Open the URL printed by Vite, usually `http://localhost:5173`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API and database health |
| GET | `/api/students` | List students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Create student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

Student JSON:
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "rollNumber": "CSE001",
  "branch": "CSE"
}
```

## Deploying on Render
### Backend (Web Service)
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment variables: `MONGO_URI`, `NODE_ENV=production`, and optionally `CLIENT_ORIGIN` (your deployed frontend URL).

### Frontend (Static Site)
- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Environment variable: `VITE_API_BASE_URL=https://YOUR-BACKEND.onrender.com/api`
- Add a rewrite rule: source `/*`, destination `/index.html`, action `Rewrite`.

After changing environment variables, redeploy the relevant service.

## Notes
- This archive contains source code and configuration, not `node_modules`, database credentials, or a production `.env`.
- Install dependencies with `npm install` in each folder.
- The project is based on the uploaded project guide, with implementation issues cleaned up and setup/deployment instructions made consistent.
