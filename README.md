# FeedbackHub – Student Feedback Management System

<p align="center">
  <strong>A MERN Stack Application for Managing Student Course Feedback</strong>
</p>

<p align="center">
  <a href="https://feedback-hub-wine.vercel.app">Live Demo</a> •
  <a href="https://github.com/ajaykarthik29/FeedbackHub">GitHub Repository</a> •
  <a href="https://feedbackhub-api-wc90.onrender.com">Backend API</a>
</p>

---

## 📌 About the Project

**FeedbackHub** is a web-based Student Feedback Management System developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application allows students to log in, submit course feedback, and rate their learning experience using a 5-star rating system. Administrators can access a dedicated dashboard to review student feedback, monitor ratings, and analyze overall feedback statistics.

The main objective is to simplify feedback collection and provide administrators with an organized platform to understand student experiences.

## ✨ Features

### 👨‍🎓 Student Module
- Student registration and login.
- Secure authentication using JSON Web Tokens (JWT).
- Course selection.
- Interactive 1–5 star rating system.
- Feedback submission with comments.
- Personalized student portal.
- Logout functionality.

### 🛡️ Admin Module
- Secure admin login.
- Role-based access control.
- Dedicated admin dashboard.
- View all submitted feedback.
- Display student names and email addresses.
- View course ratings and comments.
- Calculate average feedback rating.
- Display total feedback submissions and unique students.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Database |
| Express.js | Backend framework |
| React.js | Frontend library |
| Node.js | Backend runtime |
| JWT | Authentication |
| Mongoose | Database modeling |
| Bcrypt.js | Password hashing |
| Axios | API communication |
| React Router | Frontend navigation |
| Lucide React | Icons |
| CSS | User interface styling |
| Render | Backend deployment |
| Vercel | Frontend deployment |
| Git & GitHub | Version control |

## 🏗️ Project Architecture

```text
FeedbackHub/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── pages/
│       │   ├── Admin.jsx
│       │   ├── Feedback.jsx
│       │   ├── Login.jsx
│       │   └── Register.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Feedback.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── feedbackRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ajaykarthik29/FeedbackHub.git
```

```bash
cd FeedbackHub
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Start the backend:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd FeedbackHub/client
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

**Note:** For local development, configure the frontend API base URL in `client/src/services/api.js` to `http://localhost:5000/api`. For production, use the deployed Render API URL.

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a student |
| POST | `/api/auth/login` | Login |

### Feedback

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/feedback` | Submit feedback (authenticated) |
| GET | `/api/feedback` | Retrieve all feedback (admin only) |

Protected endpoints require a valid JWT token in the Authorization header.

```text
Authorization: Bearer <your_token>
```

## 🗄️ Database Models

### User Model

- name
- email
- password (hashed)
- role (student/admin)

### Feedback Model

- studentId
- course
- rating
- comment
- date

## 🌐 Live Deployment

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://feedback-hub-wine.vercel.app |
| Backend | Render | https://feedbackhub-api-wc90.onrender.com |
| Database | MongoDB Atlas | Cloud Database |

## 🔐 Security

- Passwords are hashed using Bcrypt.js.
- JWT-based authentication.
- Role-based authorization for administrators.
- Environment variables used for sensitive configuration.
- Environment files and admin creation scripts are excluded from Git.

Never commit database credentials, JWT secrets, passwords, or access tokens to the repository.

## 🚀 Future Enhancements

- Feedback analytics with graphical representations.
- Course-wise rating comparisons.
- Feedback search and filtering.
- Export feedback reports to PDF and Excel.
- Student feedback history.
- Admin management interface.
- Improved dashboard analytics.

## 👨‍💻 Developer

**Ajay Karthik**

B.Tech – Computer Science and Engineering (Cybersecurity)

GitHub: [@ajaykarthik29](https://github.com/ajaykarthik29)

---

<p align="center">
  <strong>FeedbackHub – Every Feedback Matters!</strong>
</p>