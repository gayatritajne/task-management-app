# Task Management Application

A full-stack Task Management application built with React, Node.js, Express, MySQL, and JWT Authentication.

This application allows users to register, login securely, and manage their tasks with complete CRUD operations.

---

## 🚀 Features

### Authentication
- User Registration
- User Login
- JWT based authentication
- Protected routes

### Task Management
- Create new tasks
- View all tasks
- Update existing tasks
- Delete tasks
- User-specific task access

### Frontend
- Modern React UI
- Responsive design
- Form validation
- Loading states
- Error handling

### Backend
- REST API architecture
- Secure password hashing
- JWT authorization middleware
- MySQL database integration

---

# Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM

## Backend

- Node.js
- Express.js
- Sequelize ORM
- JWT Authentication
- bcryptjs

## Database

- MySQL

---

# Project Structure

```
task-manager

│
├── backend
│   │
│   ├── config
│   │   └── db.js
│   │
│   ├── controllers
│   │   ├── authController.js
│   │   └── taskController.js
│   │
│   ├── middleware
│   │   └── auth.js
│   │
│   ├── models
│   │   ├── User.js
│   │   └── Task.js
│   │
│   ├── routes
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend
│   │
│   ├── src
│   │   ├── pages
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   │
│   │   ├── api.js
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── database
│   └── taskdb.sql
│
└── README.md

```

---

# Installation and Setup

## 1. Clone Repository

```bash
git clone <repository-url>

cd task-manager
```

---

# Database Setup

## Start MySQL

Using XAMPP:

1. Start Apache
2. Start MySQL


Open phpMyAdmin:

```
http://localhost/phpmyadmin
```

Create database:

```sql
CREATE DATABASE taskdb;
```

Import:

```
database/taskdb.sql
```

---

# Backend Setup

Go to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```
PORT=5000

DB_NAME=taskdb
DB_USER=root
DB_PASSWORD=
DB_HOST=localhost

JWT_SECRET=mysecretkey
```

Start backend:

```bash
npm run dev
```

or

```bash
npx nodemon server.js
```

Backend will run on:

```
http://localhost:5000
```

---

# Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start React application:

```bash
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

# API Documentation

## Authentication APIs

### Register User

Endpoint:

```
POST /api/auth/register
```

Request:

```json
{
 "name":"John",
 "email":"john@gmail.com",
 "password":"123456"
}
```

Response:

```json
{
 "message":"Registered successfully"
}
```

---

## Login User

Endpoint:

```
POST /api/auth/login
```

Request:

```json
{
 "email":"john@gmail.com",
 "password":"123456"
}
```

Response:

```json
{
 "token":"jwt_token"
}
```

---

# Task APIs

All task APIs require JWT token.

Header:

```
Authorization: token
```

---

## Get All Tasks

```
GET /api/tasks
```

---

## Create Task

```
POST /api/tasks
```

Body:

```json
{
"title":"Complete assignment",
"description":"Finish task management project"
}
```

---

## Update Task

```
PUT /api/tasks/:id
```

Body:

```json
{
"title":"Updated task"
}
```

---

## Delete Task

```
DELETE /api/tasks/:id
```

---

# How Authentication Works

1. User registers account
2. Password is encrypted using bcrypt
3. User logs in
4. Backend generates JWT token
5. Token is stored in browser local storage
6. Token is sent with every protected API request

---

# Environment Requirements

Required software:

- Node.js
- npm
- MySQL / XAMPP
- Git

---

# Screenshots

Add screenshots:

- Register page
- Login page
- Dashboard
- API responses

---

# Author

Gayatri Tajne

---

# Notes

This project was developed as part of a technical assignment.

The backend implementation uses Node.js and Express.js with MySQL instead of FastAPI while maintaining all required API functionality.