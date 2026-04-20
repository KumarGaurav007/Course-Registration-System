# 🎓 Student Enrollment System (SEP)

![SEP](./frontend/public/banner.png)


> A full-stack web application for managing student course enrollments, faculty assignments, and academic results. 

---

## 📌 Features

| Feature | Description |
|--------|-------------|
| 👥 Multi-role Authentication | Student, Faculty, and Admin roles with role-based access |
| 📚 Course Management | Create, update, delete courses with capacity limits |
| 📝 Student Enrollment | Self-service course enrollment and drop system |
| 📊 Result Management | Grade entry and student result viewing |
| 🔐 JWT Security | Secure authentication with JSON Web Tokens |
| 🗄️ SQLite Database | Lightweight file-based database |

---

## 🛠️ Tech Stack

### Backend
![Express.js](https://img.shields.io/badge/Express.js-5.x-000000?style=flat&logo=express&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-6.x-3358FF?style=flat&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-3.x-003B57?style=flat&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-9.x-000000?style=flat)

### Frontend
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA3626?style=flat&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

---

## 🏗️ Architecture

```
SEP/
├── 📂 backend/               # Express.js REST API
│   ├── 📁 config/            # Database configuration
│   ├── 📁 controllers/      # Request handlers
│   ├── 📁 middleware/       # Auth & authorization
│   ├── 📁 models/           # Sequelize models
│   └── 📁 routes/           # API route definitions
├── 📂 frontend/              # React SPA
│   └── 📂 src/
│       ├── 📁 components/   # UI components
│       ├── 📁 context/      # React Context providers
│       └── 📁 services/     # API client
└── 📄 database.sqlite      # SQLite database
```

---

## 👥 User Roles

| Role | 🔑 Permissions |
|------|---------------|
| **Student** | Browse courses, enroll/drop courses, view results, manage profile |
| **Faculty** | Manage assigned courses, view enrollments, add/update results |
| **Admin** | Full system access - manage users, courses, enrollments, results |

---

## 🌐 API Endpoints

### Authentication `/api/auth`

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/register` | Register new user | Public |
| `POST` | `/login` | Login user | Public |
| `GET` | `/profile` | Get current user profile | Auth |
| `PUT` | `/profile` | Update profile | Auth |
| `GET` | `/users` | Get all users | Admin |

### Courses `/api/courses`

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `GET` | `/` | List all courses | Public |
| `GET` | `/:id` | Get course details | Public |
| `POST` | `/` | Create course | Admin/Faculty |
| `PUT` | `/:id` | Update course | Admin/Faculty |
| `DELETE` | `/:id` | Delete course | Admin |
| `POST` | `/:id/assign-faculty` | Assign faculty | Admin |
| `GET` | `/my-courses` | Get faculty's courses | Faculty |

### Enrollments `/api/enrollments`

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/enroll` | Enroll in course | Student |
| `DELETE` | `/drop/:id` | Drop course | Student |
| `GET` | `/my-enrollments` | Student's enrollments | Student |
| `GET` | `/course/:courseId` | Course enrollments | Admin/Faculty |

### Results `/api/results`

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| `POST` | `/` | Add result | Admin/Faculty |
| `GET` | `/my-results` | Student's results | Student |
| `GET` | `/course/:courseId` | Course results | Admin/Faculty |
| `PUT` | `/:id` | Update result | Admin/Faculty |

---

## 💾 Database Schema

### Users
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | INTEGER | ✅ | Primary key |
| `username` | STRING | ✅ | Unique username |
| `email` | STRING | ✅ | Unique email |
| `password` | STRING | ✅ | Hashed password |
| `firstName` | STRING | ✅ | First name |
| `lastName` | STRING | ✅ | Last name |
| `role` | STRING | ❌ | student/faculty/admin (default: student) |
| `studentId` | STRING | ❌ | Unique student ID |
| `department` | STRING | ❌ | Department |

### Courses
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | INTEGER | ✅ | Primary key |
| `courseCode` | STRING | ✅ | Unique course code |
| `courseName` | STRING | ✅ | Course name |
| `credits` | INTEGER | ✅ | Credit hours |
| `department` | STRING | ✅ | Department |
| `semester` | STRING | ✅ | Semester |
| `maxStudents` | INTEGER | ❌ | Max capacity (default: 30) |
| `description` | TEXT | ❌ | Course description |
| `facultyId` | INTEGER | ❌ | Assigned faculty |

### Enrollments
| Field | Type | Description |
|-------|------|-------------|
| `id` | INTEGER | Primary key |
| `studentId` | INTEGER | Foreign key to User |
| `courseId` | INTEGER | Foreign key to Course |
| `status` | STRING | enrolled/dropped/completed |
| `enrolledAt` | DATE | Enrollment date |
| `droppedAt` | DATE | Drop date |

### Results
| Field | Type | Description |
|-------|------|-------------|
| `id` | INTEGER | Primary key |
| `studentId` | INTEGER | Foreign key to User |
| `courseId` | INTEGER | Foreign key to Course |
| `marks` | FLOAT | Marks obtained |
| `grade` | STRING | Letter grade |
| `semester` | STRING | Semester |

---

## 📊 Grade Scale

| Marks Range | Grade | Points |
|------------|-------|--------|
| 90 - 100 | 🏆 A+ | 4.0 |
| 80 - 89 | 🥇 A | 4.0 |
| 70 - 79 | 🥈 B+ | 3.5 |
| 60 - 69 | 🥉 B | 3.0 |
| 50 - 59 | 📗 C+ | 2.5 |
| 40 - 49 | 📘 C | 2.0 |
| 0 - 39 | ❌ F | 0.0 |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install
```

Create `.env` file in `backend/` directory:

```env
PORT=3000
DB_FILE=./database.sqlite
JWT_SECRET=your_secret_key_here
```

Start the server:

```bash
# Production
npm start

# Development (with auto-reload)
npm run dev
```

> Server runs on `http://localhost:3000`

---

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

---

## 🔐 Authentication Flow

```
┌─────────────────┐     ┌─────────────────┐      ┌─────────────────┐
│   User Registers│────>│  Password Hashed│────▶│   User Created   │
│    (bcrypt:10)  │     │    (bcrypt:10)  │      │                 │
└─────────────────┘     └─────────────────┘      └─────────────────┘
                                                            │
                                                            ▼
┌─────────────────┐     ┌─────────────────┐      ┌─────────────────┐
│   LocalStorage  │◀────│   JWT Token     │◀────│  Login Success  │
│   Token Stored  │     │   (24h expiry)  │      │                 │
└─────────────────┘     └─────────────────┘      └─────────────────┘
```

### Role-Based Access Control

```javascript
// Route protection example
router.post('/', authenticate, authorize('admin', 'faculty'), controller.createCourse);
```

| Middleware | Purpose |
|-----------|----------|
| `authenticate` | Verifies JWT token |
| `authorize(...roles)` | Checks user role |

---

## 📁 Project Structure

### Backend

```
backend/
├── 📂 config/
│   └── database.js          # Sequelize SQLite config
├── 📂 controllers/
│   ├── authController.js
│   ├── courseController.js
│   ├── enrollmentController.js
│   └── resultController.js
├── 📂 middleware/
│   └── auth.js             # JWT auth & RBAC
├── 📂 models/
│   ├── index.js            # Model associations
│   ├── User.js
│   ├── Course.js
│   ├── Enrollment.js
│   └── Result.js
├── 📂 routes/
│   ├── auth.js
│   ├── courses.js
│   ├── enrollments.js
│   └── results.js
└── 📄 index.js            # Express app entry
```

### Frontend

```
frontend/
├── 📂 src/
│   ├── 📂 components/
│   │   ├── 📂 auth/       # Login, Register
│   │   ├── 📂 admin/       # AdminDashboard
│   │   ├── 📂 faculty/    # FacultyDashboard, CourseManagement, etc.
│   │   ├── 📂 student/    # StudentDashboard, CourseList, etc.
│   │   ├── 📂 layout/     # Navbar
│   │   └── Home.jsx
│   ├── 📂 context/
│   │   └── AuthContext.jsx  # Auth state management
│   ├── 📂 services/
│   │   └── api.js         # API client
│   ├── 📄 App.jsx
│   └── 📄 main.jsx
└── 📄 index.html
```

---

## 🛡️ Security

| Security Measure | Implementation |
|-----------------|---------------|
| Password Hashing | bcrypt (salt rounds: 10) |
| Token Expiry | 24 hours |
| Authorization | Role-based (RBAC) |
| SQL Injection | Sequelize ORM protection |
| CORS | Configured for cross-origin |

---

## 📬 API Response Format

### Success
```json
{
  "message": "Operation successful",
  "data": { ... }
}
```

### Error
```json
{
  "message": "Error description"
}
```

---

## ⌨️ Development Commands

```bash
# Backend
cd backend
npm start           # Start production server
npm run dev         # Start with auto-reload

# Frontend
cd frontend
npm run dev        # Start dev server
npm run build      # Production build
npm run preview    # Preview production build
```

---

## 🔮 Future Enhancements

- 📧 Email notifications for enrollment/result updates
- 📅 Academic calendar integration
- 📈 Grade point calculation (GPA/CGPA)
- ⏳ Course capacity waitlist
- 📝 Audit logging
- 🔢 REST API versioning
- 🔄 WebSocket for real-time updates
- 📎 File upload for course materials

---

## 📄 License

MIT License - See [LICENSE](./LICENSE) for details.

---

<div align="center">

**Made with ❤️ for education**

</div>