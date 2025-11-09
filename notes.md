# 🗒️ Developer Notes — Task Manager with Insights

---

## ⚙️ Overview

This project is a **Task Management System** with an **AI-like Insights Module**.  
It allows users to:
- Manage and filter tasks
- Get summarized insights from backend logic
- Integrate seamlessly with a React frontend

---

## 🧠 Core Components

### 1️⃣ Backend (Node.js + Express)
Handles all APIs for:
- Task CRUD operations (`/tasks`)
- Insight generation (`/insights`)

### 2️⃣ Database (SQLite)
Stores tasks with fields like:
- `id`, `title`, `description`, `due_date`, `priority`, `status`

