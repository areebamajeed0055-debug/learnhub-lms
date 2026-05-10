# 🎓 LearnHub - Full Stack MERN Learning Management System

![LearnHub Banner](https://img.shields.io/badge/MERN-Stack-purple?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?style=for-the-badge&logo=mongodb)
![JWT](https://img.shields.io/badge/Auth-JWT-orange?style=for-the-badge)

---

## 📌 Project Overview

LearnHub is a **complete Full Stack Learning Management System** built using the MERN stack. It supports three roles — Admin, Instructor, and Student — with role-based dashboards, course management, enrollment system, and secure JWT authentication.

---

## 🛠️ Technologies Used

| Layer | Technology |
|-------|-----------|
| Frontend | React JS, React Router v6, Axios, Bootstrap 5 |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, Bcrypt |
| Dev Tools | Nodemon, Dotenv |

---

## 👥 User Roles

| Role | Permissions |
|------|------------|
| **Admin** | Manage users, manage courses, view analytics |
| **Instructor** | Create/edit/delete courses, upload lessons |
| **Student** | Browse courses, enroll, track progress, view profile |

---

## 📄 Pages

### Public Pages
- Home Page
- About Page
- Course Listing
- Course Detail
- Login
- Register

### Role-Based Dashboards
- Student Dashboard + Profile Page
- Instructor Dashboard
- Admin Dashboard (Analytics, Users, Courses)

---

## 🔌 API Endpoints

### Authentication
| Method | Route | Access |
|--------|-------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/profile | Private |

### Courses
| Method | Route | Access |
|--------|-------|--------|
| GET | /api/courses | Public |
| POST | /api/courses | Instructor/Admin |
| PUT | /api/courses/:id | Instructor/Admin |
| DELETE | /api/courses/:id | Instructor/Admin |
| POST | /api/courses/:id/lessons | Instructor |

### Enrollments
| Method | Route | Access |
|--------|-------|--------|
| POST | /api/enrollments | Student |
| GET | /api/enrollments/my-courses | Student |

### Users (Admin)
| Method | Route | Access |
|--------|-------|--------|
| GET | /api/users | Admin |
| DELETE | /api/users/:id | Admin |
| GET | /api/users/analytics | Admin |

---

## 🗄️ Database Models

### User Model
- name, email, password (bcrypt), role, timestamps

### Course Model
- title, description, instructor (ref), category, price, lessons, isPublished

### Enrollment Model
- student (ref), course (ref), progress, enrolledAt

---

## 📸 Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Login Page
![Login Page](screenshots/login.png)

### Register Page
![Register Page](screenshots/register.png)

### Courses Page
![Courses Page](screenshots/courses.png)

### Course Detail Page
![Course Detail](screenshots/course-detail.png)

### Student Dashboard
![Student Dashboard](screenshots/student-dashboard.png)

### Student Profile
![Student Profile](screenshots/student-profile.png)

### Instructor Dashboard
![Instructor Dashboard](screenshots/instructor-dashboard.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account
- npm

### 1. Clone Repository
```bash
git clone https://github.com/areebamajeed0055-debug/learnhub-lms.git
cd learnhub-lms
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
```
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Start backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```

App runs at **http://localhost:3000** ✅

---

## 🔐 Security Features
- Passwords hashed with **Bcrypt**
- **JWT tokens** for authentication
- **Role-based middleware** on all protected routes
- **Environment variables** for sensitive data
- No hard-coded credentials

---

## 📂 Project Structure

```
lms-project/
├── backend/
│   ├── config/          # DB connection
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth & role middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   └── .env             # Environment variables
│
└── frontend/
    └── src/
        ├── components/  # Navbar
        ├── context/     # Auth context
        ├── pages/
        │   ├── public/      # Home, Courses, Login, Register, About
        │   ├── student/     # Dashboard, Profile
        │   ├── instructor/  # Dashboard
        │   └── admin/       # Dashboard
        ├── routes/      # Protected Route
        └── services/    # Axios API calls
```

---

## 👩‍💻 Student Declaration

This project is my own work and has not been copied from any unauthorized source.

**Student Name:** Areeba Majeed
**Course:** MERN Stack Web Development