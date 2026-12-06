# 🎓 EduManage

### Modern School Management System for Ethiopian Schools

**EduManage** is a full-stack school management platform designed to simplify academic administration through centralized student records, teacher management, class organization, attendance tracking, and examination results.

Built with the MERN stack, EduManage aims to replace fragmented paper-based workflows with a modern, accessible, and organized digital management experience.

\<p align="center">
&#x20; \<a href="[https://github.com/YOUR_USERNAME/EduManage](https://github.com/YOUR_USERNAME/EduManage)">
&#x20;   \<img src="[https://img.shields.io/badge/Project-EduManage-blue?style=for-the-badge](https://img.shields.io/badge/Project-EduManage-blue?style=for-the-badge)" alt="EduManage"/>
&#x20; \</a>
&#x20; \<img src="[https://img.shields.io/badge/Stack-MERN-green?style=for-the-badge](https://img.shields.io/badge/Stack-MERN-green?style=for-the-badge)" alt="MERN Stack"/>
&#x20; \<img src="[https://img.shields.io/badge/Status-MVP-orange?style=for-the-badge](https://img.shields.io/badge/Status-MVP-orange?style=for-the-badge)" alt="MVP"/>
&#x20; \<img src="[https://img.shields.io/badge/License-MIT-blue?style=for-the-badge](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)" alt="License"/>
\</p>

\<p align="center">
&#x20; \<strong>Centralized Administration · Secure Access · Data-Driven Insights\</strong>
\</p>

---

## 📸 Application Preview

Add screenshots of your actual application here after completing the UI.

| Dashboard | Student Management |
| --------- | ------------------ |
|           |                    |

| Attendance Management | Examination Results |
| --------------------- | ------------------- |
|                       |                     |

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Problem Statement](#-problem-statement)
- [Key Features](#-key-features)
- [Advanced Capabilities](#-advanced-capabilities)
- [Technology Stack](#️-technology-stack)
- [System Architecture](#️-system-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Configuration](#-environment-configuration)
- [API Documentation](#-api-documentation)
- [Security](#-security)
- [Database Design](#-database-design)
- [Future Development](#-future-development)
- [Lessons Learned](#-lessons-learned)
- [Contributing](#-contributing)
- [Author](#-author)

---

## 🚀 Overview

Many educational institutions still depend on paper records, spreadsheets, and disconnected administrative processes.

These approaches can create challenges such as:

- Time-consuming student record management.
- Difficulty tracking daily attendance.
- Disorganized examination results.
- Limited visibility into school performance.
- Data duplication and administrative errors.

EduManage addresses these challenges through a centralized school management application.

The platform provides administrators with a unified interface for managing essential academic and administrative information.

**Project goal:** Build a practical, scalable foundation for digital school administration, with potential for future adoption by schools in Ethiopia and beyond.

---

## 🎯 Problem Statement

Educational institutions need reliable ways to organize academic information and monitor daily operations.

EduManage focuses on four core operational areas:

| Challenge                         | EduManage Solution              |
| --------------------------------- | ------------------------------- |
| Fragmented student records        | Centralized student management  |
| Disorganized teacher information  | Teacher management              |
| Manual attendance tracking        | Digital daily attendance        |
| Difficult result management       | Structured examination records  |
| Limited administrative visibility | Dashboard statistics and charts |

---

## ✨ Key Features

### 1. Authentication and Access Control

- Administrator login.
- JWT-based authentication.
- Password hashing with bcrypt.
- Protected backend API endpoints.
- Persistent login session in the browser.

### 2. Interactive Dashboard

- Overview of school statistics.
- Student enrollment information.
- Enrollment visualization.
- Recent activity and administrative summaries.

### 3. Student Management

- Register new students.
- View student records.
- Assign students to classes.
- Manage admission information.
- Delete student records.

### 4. Teacher Management

- Register teachers.
- View teacher information.
- Organize teacher records.
- Associate teachers with classes.

### 5. Class Management

- Create and manage classes.
- Assign teachers to classes.
- Associate students with classes.
- View class information and student counts.

### 6. Attendance Management

- Record daily attendance.
- Track individual student attendance.
- Support multiple attendance statuses:
  - Present
  - Absent
  - Late
  - Excused
- Associate attendance records with students and dates.

### 7. Examination Results

- Record student examination results.
- Organize results by student and class.
- Calculate percentages automatically.
- Display pass/fail indicators.

### Feature Implementation Status

| Feature                          | Implementation |
| -------------------------------- | -------------- |
| Administrator authentication     | ✅ Implemented  |
| JWT-protected APIs               | ✅ Implemented  |
| Dashboard and statistics         | ✅ Implemented  |
| Student management               | ✅ Implemented  |
| Teacher management               | ✅ Implemented  |
| Class management                 | ✅ Implemented  |
| Attendance management            | ✅ Implemented  |
| Examination results              | ✅ Implemented  |
| Editing existing records         | 🔄 Planned     |
| Teacher accounts and permissions | 🔄 Planned     |
| Advanced reporting               | 🔄 Planned     |
| Deployment                       | 🔄 Planned     |

---

## ⚡ Advanced Capabilities

EduManage is structured to support further development beyond basic CRUD operations.

### Security-oriented architecture

- Password hashing instead of storing plain-text passwords.
- Token-based authentication.
- Backend middleware for protected resources.
- Environment-based configuration for sensitive values.

### Reusable backend architecture

- Shared CRUD controller patterns.
- Separate models, controllers, routes, and middleware.
- Centralized error handling.
- MongoDB data relationships through Mongoose.

### Data-driven dashboard

- Server-provided statistics.
- Enrollment visualization.
- Centralized information for administrative monitoring.

### Extensible application design

The modular architecture provides a foundation for adding:

- Role-based access control.
- Advanced student search and filtering.
- Pagination for large datasets.
- Automated attendance summaries.
- Academic performance analytics.
- Parent and student portals.
- AI-powered academic insights.

These are extension opportunities, not claims that all such functionality is currently implemented.

---

## 🛠️ Technology Stack

EduManage uses the MERN stack with additional libraries for authentication, visualization, and development.

| Layer              | Technology     | Purpose                                |
| ------------------ | -------------- | -------------------------------------- |
| Frontend           | React          | Component-based user interface         |
| Build tool         | Vite           | Fast development and production builds |
| Styling            | CSS            | Responsive application interface       |
| Backend            | Node.js        | JavaScript runtime                     |
| API framework      | Express.js     | REST API and middleware                |
| Database           | MongoDB        | Document-oriented data storage         |
| ODM                | Mongoose       | Database schemas and models            |
| Authentication     | JSON Web Token | Token-based sessions                   |
| Password security  | bcryptjs       | Password hashing                       |
| Charts             | Recharts       | Dashboard data visualization           |
| Icons              | Lucide         | Interface icons                        |
| Version control    | Git            | Source code management                 |
| Repository hosting | GitHub         | Project collaboration and hosting      |

---

## 🏗️ System Architecture

EduManage follows a modular client-server architecture.

```text
                   ADMINISTRATOR
                         |
                         v
              +----------------------+
              |   React Frontend     |
              |                      |
              | Dashboard            |
              | Students             |
              | Teachers             |
              | Classes              |
              | Attendance           |
              | Results              |
              +----------------------+
                         |
                    HTTP / JSON
                         |
                         v
              +----------------------+
              |   Express REST API   |
              |                      |
              | Authentication       |
              | Controllers          |
              | Routes               |
              | Middleware           |
              +----------------------+
                         |
                  Mongoose ODM
                         |
                         v
              +----------------------+
              |      MongoDB         |
              |                      |
              | Users                |
              | Students             |
              | Teachers             |
              | Classes              |
              | Attendance           |
              | Results              |
              +----------------------+
```

### Request Lifecycle

1. The administrator interacts with the React application.
2. React sends an HTTP request to the Express API.
3. Authentication middleware validates protected requests.
4. Controllers execute the relevant application logic.
5. Mongoose communicates with MongoDB.
6. Express returns a JSON response.
7. React updates the interface.

### Local Development Ports

| Service  | Default address             |
| -------- | --------------------------- |
| Frontend | `http://localhost:5173`     |
| Backend  | `http://localhost:5000`     |
| MongoDB  | `mongodb://127.0.0.1:27017` |

---

## 📁 Project Structure

```text
EduManage/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── DashboardChart.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── StatCard.jsx
│   │   │
│   │   ├── hooks/
│   │   │   └── useApi.js
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Students.jsx
│   │   │   ├── Teachers.jsx
│   │   │   ├── Classes.jsx
│   │   │   ├── Attendance.jsx
│   │   │   └── Results.jsx
│   │   │
│   │   ├── utils/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── createCrudController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Student.js
│   │   ├── Teacher.js
│   │   ├── Class.js
│   │   ├── Attendance.js
│   │   └── Result.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── teacherRoutes.js
│   │   ├── classRoutes.js
│   │   ├── attendanceRoutes.js
│   │   └── resultRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── docs/
│   └── screenshots/
│
├── .gitignore
└── README.md
```

*The structure above describes the intended complete application layout. Keep only files that actually exist in your repository.*

---

## ⚙️ Getting Started

Follow these instructions to run EduManage locally.

### Prerequisites

Install the following:

- [Node.js](https://nodejs.org/) — version 18 or newer.
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) or [MongoDB Atlas](https://www.mongodb.com/atlas).
- [Git](https://git-scm.com/).
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/).

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/EduManage.git

cd EduManage
```

### 2. Configure the Backend

```bash
cd backend

npm install
```

Create a `.env` file inside the `backend` directory.

### 3. Configure Environment Variables

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/edumanage

JWT_SECRET=your_long_random_secret

JWT_EXPIRES_IN=7d
```

Generate a secure JWT secret using Node.js:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Use the generated value for `JWT_SECRET`.

**Important:** Never commit your actual `.env` file or expose your JWT secret.

### 4. Start the Backend

```bash
npm run dev
```

Expected output will resemble:

```text
MongoDB connected
EduManage server running on port 5000
```

### 5. Create the First Administrator

The initial setup endpoint should only work when no administrator account exists.

Example:

```bash
curl -X POST http://localhost:5000/api/auth/setup \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@example.com","password":"your-strong-password"}'
```

Replace the example credentials with your own.

### 6. Start the Frontend

Open a second terminal:

```bash
cd frontend

npm install

npm run dev
```

Open:

[**http://localhost:5173**](http://localhost:5173)

Sign in using the administrator account you created.

---

## 🔌 API Documentation

EduManage exposes RESTful API endpoints for its main resources.

### Authentication

| Method | Endpoint           | Description                | Access                   |
| ------ | ------------------ | -------------------------- | ------------------------ |
| GET    | `/api/health`      | API health check           | Public                   |
| GET    | `/api/auth/status` | Check initial setup status | Public                   |
| POST   | `/api/auth/setup`  | Create first administrator | Public, setup restricted |
| POST   | `/api/auth/login`  | Authenticate administrator | Public                   |
| GET    | `/api/auth/me`     | Retrieve current user      | Protected                |

### Student Management

| Method | Endpoint            | Description                |
| ------ | ------------------- | -------------------------- |
| GET    | `/api/students`     | Retrieve students          |
| POST   | `/api/students`     | Register a student         |
| GET    | `/api/students/:id` | Retrieve one student       |
| PUT    | `/api/students/:id` | Update student information |
| DELETE | `/api/students/:id` | Delete a student           |

### Teacher Management

| Method | Endpoint            | Description                |
| ------ | ------------------- | -------------------------- |
| GET    | `/api/teachers`     | Retrieve teachers          |
| POST   | `/api/teachers`     | Register a teacher         |
| GET    | `/api/teachers/:id` | Retrieve one teacher       |
| PUT    | `/api/teachers/:id` | Update teacher information |
| DELETE | `/api/teachers/:id` | Delete a teacher           |

### Class Management

| Method | Endpoint           | Description              |
| ------ | ------------------ | ------------------------ |
| GET    | `/api/classes`     | Retrieve classes         |
| POST   | `/api/classes`     | Create a class           |
| GET    | `/api/classes/:id` | Retrieve one class       |
| PUT    | `/api/classes/:id` | Update class information |
| DELETE | `/api/classes/:id` | Delete a class           |

### Attendance Management

| Method | Endpoint              | Description                 |
| ------ | --------------------- | --------------------------- |
| GET    | `/api/attendance`     | Retrieve attendance records |
| POST   | `/api/attendance`     | Record attendance           |
| GET    | `/api/attendance/:id` | Retrieve one record         |
| PUT    | `/api/attendance/:id` | Update attendance           |
| DELETE | `/api/attendance/:id` | Delete attendance record    |

### Examination Results

| Method | Endpoint           | Description                  |
| ------ | ------------------ | ---------------------------- |
| GET    | `/api/results`     | Retrieve examination results |
| POST   | `/api/results`     | Add an examination result    |
| GET    | `/api/results/:id` | Retrieve one result          |
| PUT    | `/api/results/:id` | Update a result              |
| DELETE | `/api/results/:id` | Delete a result              |

**Authentication:** All school-data endpoints require a valid authentication token. The exact implementation should be checked against the backend routes.

Example authenticated request:

```http
GET /api/students HTTP/1.1
Host: localhost:5000
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🔐 Security

Security is an important part of EduManage's backend architecture.

Implemented security measures include:

- **Password hashing:** bcryptjs protects stored administrator passwords.
- **JWT authentication:** Signed tokens authenticate administrator requests.
- **Protected APIs:** Authentication middleware restricts access to school data.
- **Environment variables:** Database credentials and JWT secrets are configured outside source code.
- **Database constraints:** Unique indexes and schema validation help prevent duplicate records.

### Current Security Considerations

- The current MVP uses browser `localStorage` for token persistence.
- The application currently focuses on a single administrator role.
- Production deployment should use HTTPS.
- Additional request validation, rate limiting, secure cookie options, and stronger access controls should be considered before real-world deployment.

---

## 🗄️ Database Design

EduManage uses MongoDB with Mongoose models to organize its information.

| Model      | Responsibility                                    |
| ---------- | ------------------------------------------------- |
| User       | Administrator authentication                      |
| Student    | Student profile and admission information         |
| Teacher    | Teacher information                               |
| Class      | Academic class information and teacher assignment |
| Attendance | Daily attendance records                          |
| Result     | Examination scores and academic results           |

### Main Relationships

```text
User
 └── Administrator account

Teacher
 └── Assigned to Class

Class
 ├── Contains Students
 ├── Has an Assigned Teacher
 ├── Has Attendance Records
 └── Has Examination Results

Student
 ├── Belongs to a Class
 ├── Has Attendance Records
 └── Has Examination Results
```

Actual references and relationship enforcement depend on the Mongoose schemas.

---

## 🗺️ Future Development

EduManage is an extensible MVP. The following improvements are planned:

### Academic Administration

- [ ] Edit and update records through the interface.
- [ ] Advanced student search and filtering.
- [ ] Pagination for large datasets.
- [ ] Academic year and semester management.
- [ ] Timetable and subject management.

### Authentication and Authorization

- [ ] Teacher accounts.
- [ ] Role-based access control.
- [ ] Separate administrator and teacher dashboards.
- [ ] Password reset functionality.
- [ ] Session management improvements.

### Analytics and Reporting

- [ ] Attendance percentage reports.
- [ ] Student performance analytics.
- [ ] Downloadable PDF and Excel reports.
- [ ] Class-level performance comparisons.
- [ ] Administrative activity logs.

### Advanced and Intelligent Features

- [ ] AI-powered academic performance insights.
- [ ] Early identification of students at academic risk.
- [ ] Automated attendance summaries.
- [ ] Intelligent administrative reporting.
- [ ] Parent and student portals.

### Production Readiness

- [ ] Automated backend and frontend tests.
- [ ] Production deployment.
- [ ] CI/CD pipeline.
- [ ] Database backup and recovery strategy.
- [ ] Monitoring and logging.

---

## 🧪 Testing and Quality Assurance

The application should be verified across its main workflows before production use.

| Test Area           | Expected Behavior                               |
| ------------------- | ----------------------------------------------- |
| Backend startup     | Server starts successfully                      |
| Database connection | MongoDB connection succeeds                     |
| Authentication      | Valid credentials are accepted                  |
| Invalid login       | Incorrect credentials are rejected              |
| API protection      | Unauthenticated requests are rejected           |
| Student management  | Student records can be managed                  |
| Teacher management  | Teacher records can be managed                  |
| Class management    | Class information can be managed                |
| Attendance          | Attendance records can be recorded              |
| Results             | Examination results can be stored and retrieved |

*Automated test coverage is a future improvement unless test suites are added to the repository.*

---

## 📚 What I Learned

Developing EduManage has provided practical experience in:

- Building a full-stack MERN application.
- Designing RESTful APIs with Express.js.
- Creating MongoDB schemas and relationships using Mongoose.
- Implementing JWT authentication and password hashing.
- Structuring backend applications with reusable controllers and middleware.
- Building reusable React components.
- Connecting frontend applications to backend services.
- Managing application configuration and environment variables.
- Using Git and GitHub for version control and project organization.
- Translating an administrative problem into a working software solution.

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

To contribute:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test your implementation.
5. Submit a pull request with a clear description.

```bash
git checkout -b feature/your-feature-name

git add .

git commit -m "Add your feature description"

git push origin feature/your-feature-name
```

---

## 👨‍💻 Author

**Tnsaie Hunegnaw**

Software Engineering Student | Full-Stack Developer | AI Enthusiast

Bahir Dar, Ethiopia

- GitHub: [@tnsu12](https://github.com/tnsu12)
- LinkedIn: [Add your LinkedIn profile](https://www.linkedin.com/)

---

## 📄 License

This project is distributed under the MIT License. See the `LICENSE` file for details.

---

\<p align="center">   \<strong>EduManage — Making School Administration More Organized, Accessible, and Data-Driven.\</strong> \</p>

\<p align="center">   Built with ❤️ in Ethiopia 🇪🇹 \</p>
