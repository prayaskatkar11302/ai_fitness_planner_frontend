# 🏋️ AI Fitness Planner

An AI-powered Fitness Planner built with the MERN Stack that generates personalized workout plans, diet suggestions, calorie recommendations, and weekly fitness schedules using AI. Users can securely register, log in, save generated plans, view history, and download plans as PDF.

---

## 🚀 Features

- 🔐 User Authentication (JWT)
- 👤 User Registration & Login
- 🤖 AI-generated Fitness Plans
- 🏋️ Personalized Workout Plan
- 🥗 Diet Suggestions
- 🔥 Daily Calorie Recommendation
- 📅 Weekly Fitness Schedule
- 💡 Fitness Tips
- 🚀 Weekly Motivation Message
- 📜 Fitness Plan History
- 👀 View Previously Generated Plans
- 🗑️ Delete Fitness Plans
- 📄 Download Fitness Plan as PDF
- 📱 Responsive UI using Bootstrap

---

## 🛠️ Tech Stack

### Frontend

- React.js
- React Router DOM
- Axios
- Bootstrap
- React Toastify

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- PDFKit

### AI

- Google Gemini API

---

## 📂 Project Structure

```
AI-Fitness-Planner
│
├── Client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── context
│   │   └── App.jsx
│   └── package.json
│
├── Server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   ├── .env
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/your-username/AI-Fitness-Planner.git

cd AI-Fitness-Planner
```

---

### 2. Install Dependencies

#### Frontend

```bash
cd Client

npm install
```

#### Backend

```bash
cd Server

npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the **Server** folder.

```env
PORT=7000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

JWT_EXPIRES_IN=7d

GEMINI_API_KEY=your_gemini_api_key
```

---

## ▶️ Run Application

### Backend

```bash
cd Server

npm run dev
```

Server runs on

```
http://localhost:7000
```

---

### Frontend

```bash
cd Client

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

## 📌 API Endpoints

### Authentication

| Method | Endpoint | Description |
|----------|-----------------|----------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |

---

### Fitness Plans

| Method | Endpoint | Description |
|----------|---------------------------|-------------------------|
| POST | /api/plans/generate | Generate Fitness Plan |
| GET | /api/plans | Get User Plans |
| GET | /api/plans/:id | Get Single Plan |
| DELETE | /api/plans/:id | Delete Plan |
| GET | /api/plans/download/:id | Download PDF |

---

## 📸 Screenshots

Add screenshots here after deployment.

Example:

```
Login Page

Dashboard

Generated Fitness Plan

History Page

PDF Download
```

---

## 🔒 Authentication Flow

1. User Registers
2. Password is hashed using bcrypt
3. User logs in
4. JWT Token is generated
5. Token is stored in Local Storage
6. Protected APIs verify the JWT before processing requests

---

## 🤖 AI Workflow

```
User Input

↓

React Form

↓

Express API

↓

Gemini AI

↓

Generated Fitness Plan

↓

MongoDB

↓

React UI
```

---

## 🎯 Future Improvements

- Progress Tracking
- BMI Calculator
- Email Notifications
- Grocery List Generation
- AI Chat Assistant
- Exercise Videos
- Dark Mode
- Admin Dashboard

---

