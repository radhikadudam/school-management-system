# School Management System

## 📌 Overview
A full-stack web application to manage students and tasks with secure admin login.

---

## 🚀 Features
- Admin Authentication (JWT)
- Student Management (Add, Delete, View)
- Task Assignment System
- Mark tasks as completed
- Protected routes (only logged-in admin can access dashboard)

---

## 🛠 Tech Stack
Frontend: React.js  
Backend: Node.js, Express.js  
Database: MongoDB  

---

## ⚙️ Setup Instructions

### 1. Clone repo
git clone <your-repo-link>

### 2. Backend setup
cd server  
npm install  

Create `.env` file:
MONGO_URI=your_mongodb_connection  
JWT_SECRET=your_secret  

Run server:
npx nodemon server.js  

---

### 3. Frontend setup
cd client  
npm install  
npm start  

---

## 🔑 Login Credentials
Email: admin@gmail.com  
Password: 123456  

---

## 📂 API Endpoints

### Auth
POST /api/auth/login  

### Students
GET /api/students  
POST /api/students  
DELETE /api/students/:id  

### Tasks
GET /api/tasks  
POST /api/tasks  
PUT /api/tasks/:id  
DELETE /api/tasks/:id  

---

## ✨ Future Improvements
- Edit student/task  
- Search & filter  
- Better UI enhancements  
- Deployment  

---

## 📌 Author
Your Name