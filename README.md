# LearnHub - MERN Stack Learning Management System

## Project Overview

LearnHub is a full-featured Learning Management System (LMS) built using the MERN Stack (MongoDB, Express, React, Node.js). It enables students to enroll in courses, instructors to manage content, and administrators to control the platform efficiently.

---

## Features

### Student

* Register and login
* Browse courses
* Enroll in courses
* View enrolled courses

### Instructor

* Create courses
* Edit and delete courses
* Upload lessons

### Admin

* Manage users
* Manage courses
* View platform analytics

---

## Authentication and Security

* JWT-based authentication
* Password hashing using Bcrypt
* Protected routes
* Role-based authorization (Admin, Instructor, Student)

---

## Technology Stack

### Frontend

* React JS
* React Router
* Axios
* CSS / Bootstrap

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

---

## Project Structure

### Backend

* models/
* controllers/
* routes/
* middleware/
* config/
* server.js

### Frontend

* components/
* pages/
* services/
* routes/
* context/

---

## API Endpoints

### Authentication

* POST /register
* POST /login

### Courses

* GET /courses
* POST /courses
* PUT /courses/:id
* DELETE /courses/:id

### Users

* GET /users
* DELETE /users/:id

### Enrollment

* POST /enroll
* GET /my-courses

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/learnhub.git
```

### 2. Backend setup

```bash
cd backend
npm install
npm run dev
```

### 3. Frontend setup

```bash
cd frontend
npm install
npm start
```

---

## Environment Variables

Create a .env file in the backend folder and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

## Screenshots

Add screenshots of the following:

* Home page
* Login and registration pages
* Student dashboard
* Instructor dashboard
* Admin panel

---

## Live Demo

Frontend: https://your-frontend.vercel.app
Backend: https://your-backend.onrender.com

---

## Author

Your Name

Areeba

## License

This project is for educational purposes only.
