# 💼 Job Portal (Full Stack)

A full-stack Job Portal web application where **candidates can search & apply for jobs** and **recruiters can post and manage job listings**.

---

## 🚀 Features

### 👨‍💼 Candidate

* Browse available jobs
* Search and filter jobs
* Apply for jobs
* View applied jobs

### 🧑‍💻 Recruiter

* Post new job listings
* View applicants
* Manage job posts

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Redux Toolkit

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Other Tools

* JWT Authentication
* Cloudinary (for file uploads)

---

## 📁 Project Structure

```bash
JOB-PORTAL-2/
│── backend/
│   ├── src/
│   ├── server.js
│   └── package.json
│
│── frontend/
│   ├── src/
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/job-portal.git
cd job-portal
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
npm run dev
```

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🔐 Environment Variables

Create a `.env` file in the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret
CLOUDINARY_API_KEY=your_key
```

---

## 🌐 Future Improvements

* Resume parsing with AI
* Job recommendations
* Admin dashboard
* Notifications system

---