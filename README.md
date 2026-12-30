# 🎓 Student Management System

\<p align="center">   \<strong>A Modern Full-Stack Web Application for Efficient Student Record Management\</strong> \</p>

\<p align="center">   \<a href="[https://student-management-frontend-ejjx.onrender.com](https://student-management-frontend-ejjx.onrender.com)">🌐 Live Application\</a> •   \<a href="[https://student-management-backend-bl4k.onrender.com](https://student-management-backend-bl4k.onrender.com)">⚙️ Backend API\</a> •   \<a href="[https://student-management-backend-bl4k.onrender.com/health](https://student-management-backend-bl4k.onrender.com/health)">💚 API Health\</a> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Frontend-React-blue?logo=react](https://img.shields.io/badge/Frontend-React-blue?logo=react)" />   \<img src="[https://img.shields.io/badge/Backend-Node.js-green?logo=nodedotjs](https://img.shields.io/badge/Backend-Node.js-green?logo=nodedotjs)" />   \<img src="[https://img.shields.io/badge/Database-MongoDB-darkgreen?logo=mongodb](https://img.shields.io/badge/Database-MongoDB-darkgreen?logo=mongodb)" />   \<img src="[https://img.shields.io/badge/Deployment-Render-purple?logo=render](https://img.shields.io/badge/Deployment-Render-purple?logo=render)" />   \<img src="[https://img.shields.io/badge/Status-Live-brightgreen](https://img.shields.io/badge/Status-Live-brightgreen)" /> \</p>

---

## ✨ Overview

The **Student Management System** is a full-stack web application designed to simplify and streamline student record management.

Built with a modern technology stack, it provides an interactive frontend, a RESTful backend, and a MongoDB database to manage student information efficiently.

The application follows a modular architecture, separating frontend presentation, backend business logic, and database operations.

## 🌐 Live Demo

| Component               | Live Link                                                                   |
| ----------------------- | --------------------------------------------------------------------------- |
| 🌍 Frontend Application | [Launch Website](https://student-management-frontend-ejjx.onrender.com)     |
| ⚙️ Backend API          | [Open API](https://student-management-backend-bl4k.onrender.com)            |
| 💚 Database Health      | [Check Status](https://student-management-backend-bl4k.onrender.com/health) |

## 🚀 Key Features

| Feature                  | Description                                |
| ------------------------ | ------------------------------------------ |
| 📊 Dashboard             | Overview of student records and statistics |
| ➕ Add Students           | Register new student information           |
| 📋 Student Directory     | View and manage student records            |
| ✏️ Update Records        | Edit existing student details              |
| 🗑️ Delete Records       | Remove student entries                     |
| 🗄️ Database Integration | Persistent storage using MongoDB           |
| 🔗 REST API              | Communication between frontend and backend |
| 📱 Responsive UI         | Modern and user-friendly interface         |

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

### 2. Configure the Backend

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

Start the backend server:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### 3. Configure the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

## 🔌 REST API Documentation

**Production API Base URL:**

```text
https://student-management-backend-bl4k.onrender.com
```

| HTTP Method | Endpoint            | Function              |
| ----------- | ------------------- | --------------------- |
| GET         | `/`                 | API status            |
| GET         | `/health`           | Database health       |
| GET         | `/api/students`     | Retrieve all students |
| GET         | `/api/students/:id` | Retrieve a student    |
| POST        | `/api/students`     | Create a student      |
| PUT         | `/api/students/:id` | Update a student      |
| DELETE      | `/api/students/:id` | Delete a student      |

## ☁️ Deployment Configuration

The application is deployed using two independent Render services connected to the same GitHub repository.

### Frontend — Static Site

| Configuration     | Value                          |
| ----------------- | ------------------------------ |
| Service Type      | Static Site                    |
| Root Directory    | `frontend`                     |
| Build Command     | `npm install && npm run build` |
| Publish Directory | `dist`                         |

Environment variable:

```env
VITE_API_BASE_URL=https://student-management-backend-bl4k.onrender.com/api
```

### Backend — Web Service

| Configuration  | Value         |
| -------------- | ------------- |
| Service Type   | Web Service   |
| Root Directory | `backend`     |
| Build Command  | `npm install` |
| Start Command  | `npm start`   |

Environment variables:

```env
MONGO_URI=your_mongodb_connection_string
NODE_ENV=production
CLIENT_ORIGIN=https://student-management-frontend-ejjx.onrender.com
```

**Note:** Render automatically assigns the backend `PORT` environment variable.

### React Router Configuration

Configure the following rewrite rule in Render → Frontend → Redirects/Rewrites:

| Source | Destination   | Action  |
| ------ | ------------- | ------- |
| `/*`   | `/index.html` | Rewrite |

## 🔐 Security Practices

- Sensitive credentials are stored in environment variables.
- `.env` files are excluded from Git tracking.
- MongoDB credentials should never be exposed publicly.
- CORS restricts access to the configured frontend origin.
- Frontend environment variables must not contain private secrets.

## 👨‍💻 Developer

\<p align="center">
&#x20; \<strong>Aniruddh Vashishtha\</strong>\<br/>
&#x20; Full-Stack Web Development Project
&#x20; \<br/>\<br/>
&#x20; \<a href="[https://github.com/aniruddhvashishtha196](https://github.com/aniruddhvashishtha196)">
&#x20;   \<img src="[https://img.shields.io/badge/GitHub-Visit%20Profile-black?logo=github](https://img.shields.io/badge/GitHub-Visit%20Profile-black?logo=github)" />
&#x20; \</a>
\</p>

---

\<p align="center">
&#x20; \<strong>🎓 Student Management System\</strong>\<br/>
&#x20; Built with React • Node.js • Express • MongoDB
&#x20; \<br/>
&#x20; \<em>Designed to make student record management simpler and smarter.\</em>
\</p>
