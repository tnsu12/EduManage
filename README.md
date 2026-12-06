# 🎓 EduManage

<div align="center">

### A Modern School Management System, Built for Ethiopian Schools

A full-stack MERN application designed to simplify school administration, student management, and academic operations.

![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Build-Vite-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/API-Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)
![Status](https://img.shields.io/badge/Status-MVP%20in%20Development-orange)

</div>

---

## 📖 Table of Contents

- [About EduManage](#-about-edumanage)
- [Why I Built This](#-why-i-built-this)
- [Project Objectives](#-project-objectives)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Configuration](#-environment-configuration)
- [API Endpoints](#-api-endpoints)
- [Database Design](#-database-design)
- [Roadmap](#-roadmap)
- [What I Am Learning](#-what-i-am-learning)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

---

## 💡 About EduManage

EduManage is a modern School Management System built using the MERN stack.

The project aims to provide schools with a centralized digital platform for managing student information, teachers, classes, and academic activities.

It is designed with the needs of Ethiopian schools in mind, with a focus on simplicity, accessibility, and practical administration.

The initial version is an MVP (Minimum Viable Product), with additional functionality planned for future development.

## 🎯 Why I Built This

Many schools still depend on paper-based records and disconnected spreadsheets to manage their daily administrative activities.

This can create challenges such as:

- Difficulty finding student information.
- Time-consuming administrative processes.
- Repeated data entry and record-keeping mistakes.
- Difficulty monitoring student information.
- Limited access to organized school data.

EduManage aims to address these challenges by bringing essential school-management operations into one centralized application.

I am developing this project as a practical full-stack engineering project with the long-term goal of making it useful for real educational institutions.

---

## 🎯 Project Objectives

1. Digitize student information management.
2. Simplify school administration.
3. Provide an organized dashboard for school administrators.
4. Centralize teacher and classroom information.
5. Build a responsive and accessible user interface.
6. Develop a foundation for attendance and academic performance management.

---

## ✨ Features

| Feature | Description | Status |
|---|---|---|
| Express REST API | Backend API with health check | ✅ Completed |
| MongoDB Connection | Database connection using Mongoose | ✅ Completed |
| Admin Dashboard | Centralized school overview | 🚧 In progress |
| Student Management | Add, view, edit, and delete students | 🚧 In progress |
| Teacher Management | Manage teacher records | 📋 Planned |
| Class Management | Organize classes and sections | 📋 Planned |
| Attendance Management | Record and monitor attendance | 📋 Planned |
| Academic Results | Manage student academic records | 📋 Planned |
| Authentication | Secure login and user roles | 📋 Planned |
| Responsive Interface | Desktop, tablet, and mobile support | 📋 Planned |

---

## 🛠 Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React | User interface |
| Build Tool | Vite | Development and production builds |
| Styling | CSS | Responsive interface and visual design |
| Backend | Node.js | Server-side JavaScript runtime |
| API Framework | Express.js | REST API and request handling |
| Database | MongoDB | Persistent data storage |
| ODM | Mongoose | MongoDB models and database operations |
| Environment | dotenv | Environment configuration |
| Cross-Origin | CORS | Frontend-backend communication |
| Version Control | Git | Source code versioning |
| Repository | GitHub | Remote code hosting |

---

## 🏗 System Architecture

EduManage follows a three-layer architecture.

```mermaid
flowchart TD
    A["User / Administrator"]
    B["React Frontend<br/>Vite - Port 5173"]
    C["Express REST API<br/>Node.js - Port 5000"]
    D[("MongoDB Database<br/>edumanage")]

    A --> B
    B <-->|HTTP Requests / JSON Responses| C
    C <-->|Mongoose Operations| D
```

### How It Works

1. An administrator interacts with the React frontend.
2. React sends HTTP requests to the Express backend.
3. Express processes the requests and performs business logic.
4. Mongoose communicates with MongoDB.
5. MongoDB returns the requested data.
6. Express sends a JSON response to React.
7. React updates the interface.

---

## 📁 Project Structure

```text
EduManage/
│
├── frontend/
│   ├── public/
│   │   └── images/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │
│   ├── controllers/
│   │
│   ├── routes/
│   │
│   ├── middleware/
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

Follow these instructions to run EduManage locally.

### Prerequisites

Install the following:

- [Node.js](https://nodejs.org/) — Version 18 or newer.
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) — Running locally, or a MongoDB Atlas cluster.
- [Git](https://git-scm.com/).
- [Visual Studio Code](https://code.visualstudio.com/).

### 1. Clone the Repository

```bash
git clone https://github.com/tnsu12/EduManage.git

cd EduManage
```

### 2. Configure the Backend

Navigate to the backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory.

### 3. Configure Environment Variables

Add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/edumanage
```

For MongoDB Atlas, replace the local connection string with your own connection URI.

Never publish your actual database credentials.

### 4. Start the Backend

```bash
npm run dev
```

Expected terminal output:

```text
MongoDB connected successfully!
EduManage server running on port 5000
```

### 5. Start the Frontend

Open a second terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:5173

---

## 🔌 API Endpoints

The backend provides REST API endpoints.

### General Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/` | Welcome message | ✅ |
| GET | `/api/health` | API health check | ✅ |

### Student Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/api/students` | Retrieve all students | 🚧 |
| GET | `/api/students/:id` | Retrieve one student | 🚧 |
| POST | `/api/students` | Register a student | 🚧 |
| PUT | `/api/students/:id` | Update student information | 🚧 |
| DELETE | `/api/students/:id` | Delete a student | 🚧 |

*Endpoints marked in progress are planned and should not be considered implemented until tested.*

---

## 🗄 Database Design

EduManage uses MongoDB as its database and Mongoose as its Object Data Modeling library.

The planned database collections include:

| Collection | Purpose |
|---|---|
| Students | Student personal and academic information |
| Teachers | Teacher profiles and professional information |
| Classes | Class names, sections, and assignments |
| Attendance | Daily student attendance records |
| Results | Student academic performance |
| Users | Administrator and staff accounts |

The database name is:

```text
edumanage
```

---

## 🗺 Development Roadmap

### Phase 1 — Project Foundation

- [x] Initialize MERN project.
- [x] Create React frontend using Vite.
- [x] Create Express backend.
- [x] Configure MongoDB connection.
- [x] Initialize Git repository.
- [ ] Publish initial project to GitHub.

### Phase 2 — Dashboard Development

- [ ] Build responsive dashboard layout.
- [ ] Create sidebar navigation.
- [ ] Add statistics cards.
- [ ] Add dashboard charts.
- [ ] Integrate local visual assets.

### Phase 3 — Core School Management

- [ ] Create Student model.
- [ ] Implement student CRUD API.
- [ ] Build student management interface.
- [ ] Connect frontend to backend.
- [ ] Create teacher management overview.
- [ ] Create class management overview.

### Phase 4 — Advanced Functionality

- [ ] User authentication.
- [ ] Administrator and staff roles.
- [ ] Attendance tracking.
- [ ] Academic results management.
- [ ] Input validation and error handling.

### Phase 5 — Testing and Deployment

- [ ] Test backend endpoints.
- [ ] Test frontend functionality.
- [ ] Improve responsive design.
- [ ] Prepare production build.
- [ ] Deploy the application.

---

## 📚 What I Am Learning

Through EduManage, I am developing practical experience in:

- Full-stack MERN application architecture.
- React components and state management.
- Building REST APIs with Express.
- MongoDB database integration using Mongoose.
- Environment configuration and application security.
- Frontend-backend communication.
- CRUD operations and data management.
- Git and GitHub workflows.
- Software engineering practices and project organization.

---

## 🔮 Future Improvements

Potential future enhancements include:

- Parent and student portals.
- SMS notifications.
- School fee management.
- Report generation and PDF exports.
- Academic calendar management.
- Ethiopian academic-year configuration.
- Amharic language support.
- Role-based access control.
- Cloud deployment and database backups.

---

## 👨‍💻 Author

**Tnsaie Hunegnaw**

Full-Stack Developer | AI Integration | Video Editing

📍 Bahir Dar, Ethiopia

- GitHub: [@tnsu12](https://github.com/tnsu12)

---

## 📄 License

This project is currently being developed as a learning and demonstration project.

A formal open-source license may be added in a future release.

---

<div align="center">

### 🎓 EduManage

**Making school administration simpler through technology.**

Built with ❤️ in Bahir Dar, Ethiopia.

</div>