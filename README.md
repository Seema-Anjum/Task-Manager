# 🧠 Task Manager API with Insights

A simple yet powerful **Task Management System** built with **Node.js**, providing CRUD APIs and intelligent **insights** based on task data.

---

## 🚀 Features

- Add, view, and update tasks.
- Filter tasks by **status** or **priority**.
- Generate **task insights** (open tasks, priority distribution, due-soon count).
- Clean modular code structure with **Express.js** and **SQLite**.
- CORS-enabled and ready for frontend integration (React).

---

## 🧱 Tech Stack

**Backend:** Node.js, Express.js  
**Database:** SQLite (with sqlite3)  
**Frontend:** React.js 

---

## 📂 Folder Structure

task-tracker/
├── backend/
│   ├── node_modules/
│   ├── server.js             # Main Express application setup, database initialization
│   ├── package.json
│   ├── src/
│   │   ├── services/         # Logic for DB interaction 
│   │   ├── routes/           # Express routers 
│   │   └── db/               # Database connection and schema creation logic
│   └── task_tracker.db      
├── frontend/
│   ├── node_modules/
│   ├── package.json         
│   ├── public/
│   │   
│   └── src/
│       ├── components/  
|       |      |── Form.jsx    
|       |      |__ Insights.jsx
|       |      |__ TaskList.jsx
|       |      |__ TaskTracker.jsx
│       └── App.js            # Main application logic
├── README.md                 # Setup and run instructions
├── DECLARATION.md            # AI usage confirmation
               


---

## ⚙️ Setup Instructions

### 1️⃣ Install Dependencies
```bash
npm install

2️⃣ Start Server
node index.js

