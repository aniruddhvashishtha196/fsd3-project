# 🎓 Student Management System

### A Modern Full-Stack Web Application for Efficient Student Record Management

[🌐 Live Application](https://student-management-frontend-ejjx.onrender.com) | [⚙️ Backend API](https://student-management-backend-bl4k.onrender.com) | [💚 API Health](https://student-management-backend-bl4k.onrender.com/health)

![React](https://img.shields.io/badge/Frontend-React-blue?logo=react)
![Node.js](https://img.shields.io/badge/Backend-Node.js-green?logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-darkgreen?logo=mongodb)
![Render](https://img.shields.io/badge/Deployment-Render-purple?logo=render)
![Status](https://img.shields.io/badge/Status-Live-brightgreen)

---

## ✨ Overview

The **Student Management System** is a full-stack web application designed to simplify and streamline student record management.

Built using modern web technologies, this application combines an interactive React frontend, a Node.js and Express backend, and MongoDB database integration to provide an efficient student management experience.

## 🌐 Live Demo

| Component | Live Link |
|---|---|
| 🌍 Frontend Application | [Launch Website](https://student-management-frontend-ejjx.onrender.com) |
| ⚙️ Backend API | [Open API](https://student-management-backend-bl4k.onrender.com) |
| 💚 Database Health | [Check Status](https://student-management-backend-bl4k.onrender.com/health) |

## 🚀 Key Features

| Feature | Description |
|---|---|
| 📊 Dashboard | Overview of student records and statistics |
| ➕ Add Students | Register new student information |
| 📋 Student Directory | View and manage student records |
| ✏️ Update Records | Edit existing student details |
| 🗑️ Delete Records | Remove student entries |
| 🗄️ Database Integration | Persistent storage using MongoDB |
| 🔗 REST API | Communication between frontend and backend |
| 📱 Responsive UI | Modern and user-friendly interface |

## 🧰 Technology Stack

### 🎨 Frontend Development

- **React.js** – Component-based user interface
- **Vite** – Fast development and build tooling
- **Tailwind CSS** – Utility-first styling
- **JavaScript** – Application functionality
- **React Router** – Client-side navigation

### ⚙️ Backend Development

- **Node.js** – JavaScript runtime
- **Express.js** – Backend framework
- **Mongoose** – MongoDB object modeling
- **REST API** – Frontend/backend communication
- **CORS** – Cross-origin request handling
- **dotenv** – Environment configuration

### 🗄️ Database & Deployment

- **MongoDB Atlas** – Cloud database
- **Render** – Frontend and backend hosting
- **GitHub** – Source code management

## 🏗️ Project Architecture

```text
                       USER
                         |
                         ▼
                 REACT FRONTEND
                    (Vite)
                         |
                         ▼
                     REST API
                         |
                         ▼
                 EXPRESS BACKEND
                   (Node.js)
                         |
                         ▼
                    MONGOOSE
                         |
                         ▼
                     MONGODB
```

## 📂 Folder Structure

```text
fsd3-project/
│
├── frontend/                 # React Frontend
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── layouts/          # Application layouts
│   │   ├── pages/            # Application pages
│   │   ├── services/         # API communication
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── backend/                  # Node.js Backend
│   ├── config/               # Database configuration
│   │   └── db.js
│   ├── middleware/           # Error handling
│   │   └── errorHandler.js
│   ├── models/               # MongoDB models
│   │   └── Student.js
│   ├── routes/               # API routes
│   │   └── student.routes.js
│   ├── .env.example
│   ├── app.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚡ Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/aniruddhvashishtha196/fsd3-project.git
cd fsd3-project
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
CLIENT_ORIGIN=http://localhost:5173
```

Start the backend development server:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔌 REST API Documentation

**Production API Base URL:**

```text
https://student-management-backend-bl4k.onrender.com
```

| HTTP Method | Endpoint | Function |
|---|---|---|
| GET | `/` | API status |
| GET | `/health` | Database health |
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student |
| POST | `/api/students` | Create a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## ☁️ Deployment Configuration

The application is deployed using two independent Render services connected to the same GitHub repository.

### 🎨 Frontend — Render Static Site

| Configuration | Value |
|---|---|
