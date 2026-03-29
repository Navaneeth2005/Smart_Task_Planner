# Smart Task Planner - Complete Setup Guide

A full-stack task management application with intelligent priority assignment, habit detection, and productivity analytics.

---

## 📁 Project Structure

```
Smart_task_planner/
├── backend/
│   ├── package.json
│   ├── .env
│   ├── db/
│   │   └── schema.sql
│   └── src/
│       ├── server.js           # Main entry point
│       ├── config/
│       │   └── database.js     # PostgreSQL connection
│       ├── controllers/
│       │   ├── authController.js
│       │   ├── taskController.js
│       │   └── analyticsController.js
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── taskRoutes.js
│       │   └── analyticsRoutes.js
│       └── services/
│           ├── priorityService.js
│           ├── habitService.js
│           └── analyticsService.js
│
└── frontend/
    ├── index.html       # Landing page (Login/Signup)
    ├── dashboard.html   # Task management dashboard
    ├── analytics.html   # Analytics & insights
    └── src/
        ├── services/
        │   └── api.js          # API service layer
        └── styles/
            └── main.css
```

---

## 🚀 Step 1: Database Setup (pgAdmin)

### Create Database
1. Open **pgAdmin**
2. Right-click **Databases** → **Create** → **Database**
3. Name: `smart_task_planner`
4. Click **Save**

### Create Tables
1. Right-click on `smart_task_planner` database
2. Click **Query Tool** (or press `Ctrl+E`)
3. Copy and paste the content from `backend/db/schema.sql`
4. Click **Execute** (F5)

---

## ⚙️ Step 2: Backend Setup

### Install Dependencies
```bash
cd backend
npm install
```

### Configure Environment
Edit `backend/.env`:
```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=smart_task_planner
DB_PASSWORD=your_password_here
DB_PORT=5432
PORT=5000
```

### Start Server
```bash
npm start
```

You should see:
```
═══════════════════════════════════════════
   🧠 Smart Task Planner API
═══════════════════════════════════════════
   Server running on port 5000
═══════════════════════════════════════════
```

---

## 🎨 Step 3: Frontend Setup

### Option A: Direct Browser
Simply open these files in your browser:
- `frontend/login.html`
- `frontend/signup.html`
- `frontend/index.html`

### Option B: Live Server (Recommended)
Using VS Code:
1. Install "Live Server" extension
2. Right-click `index.html` → "Open with Live Server"

---

## 🧪 Step 4: Test the Application

### 1. Sign Up
- Open `signup.html`
- Create a new account

### 2. Login
- Use your credentials to login
- You'll be redirected to the dashboard

### 3. Add Tasks
- Fill in title, description, deadline
- Priority is auto-calculated!

### 4. Test Features
- Mark tasks complete
- Delete tasks
- Filter by status
- View analytics

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | User login |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

### Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analytics` | Full analytics |
| GET | `/api/analytics/stats` | Quick stats |

---

## 🎯 Smart Features

### 1. Auto Priority Calculation
- **High**: Due in 0-2 days
- **Medium**: Due in 3-7 days
- **Low**: Due in 7+ days

### 2. Habit Detection
Tasks with the same title repeated 3+ times are flagged as "Habit"

### 3. Productivity Score
```
Score = (Completed Tasks / Total Tasks) × 100
```

### 4. Performance Levels
- **Excellent**: ≥80% completion rate
- **Good**: ≥60% completion rate
- **Average**: ≥40% completion rate
- **Needs Improvement**: <40% completion rate

---

## 🛠️ Troubleshooting

### Database Connection Error
```
Error: getaddrinfo EAI_FAIL
```
**Fix**: Check `.env` file - `DB_HOST` should be `localhost`, not an IP/hostname

### CORS Error
```
Access-Control-Allow-Origin blocked
```
**Fix**: Backend CORS is enabled. Make sure backend is running on port 5000.

### Module Not Found
```
Cannot find module './src/...'
```
**Fix**: Use `type: "module"` in package.json or use CommonJS syntax

---

## 📚 Tech Stack

- **Frontend**: HTML5, CSS3, Bootstrap 5, Vanilla JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **HTTP Client**: Fetch API

---

## 💡 Tips for Academic Project

1. **Explain the Architecture**: Show the MVC pattern in backend
2. **Highlight Smart Features**: Priority algorithm, habit detection
3. **Show Analytics**: Productivity insights are impressive
4. **Mobile Responsive**: Bootstrap makes it work everywhere
5. **Clean Code**: Follows best practices

---

**Good luck with your project!**
