# 🌍 CivicConnect

<p align="center">
  <img src="https://img.shields.io/badge/React-19-blue?logo=react" />
  <img src="https://img.shields.io/badge/Node.js-Express-green?logo=node.js" />
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL-success?logo=supabase" />
  <img src="https://img.shields.io/badge/TailwindCSS-4.0-38B2AC?logo=tailwindcss" />
  <img src="https://img.shields.io/badge/JWT-Authentication-orange" />
  <img src="https://img.shields.io/badge/Hosted-Render-purple" />
</p>

---

# 📌 Overview

**CivicConnect** is a full-stack civic complaint management platform that bridges the gap between citizens and local authorities.

Citizens can report public issues, upload supporting images, vote on existing complaints, and track complaint progress in real time. Administrators can review complaints, update statuses, manage users, create donation campaigns, and monitor platform analytics through a dedicated dashboard.

The application follows a modern client-server architecture using **React**, **Express.js**, and **Supabase**, with deployment on **Render**.

---

# ✨ Features

### 👤 Citizen Features

- Secure Registration & Login
- JWT Authentication
- Raise Civic Complaints
- Upload Complaint Images
- Track Complaint Status
- Community Voting
- View Complaint Updates
- Notification System
- Responsive Dashboard

### 🛠️ Admin Features

- Secure Admin Login
- Complaint Management
- Approve / Reject Complaints
- Update Complaint Status
- User Management
- Donation Campaign Management
- Analytics Dashboard
- Notifications
- Role-Based Access Control

---

# 🛠️ Tech Stack

## Frontend

- React 19
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Framer Motion
- Recharts

## Backend

- Node.js
- Express.js
- JWT Authentication

## Database

- Supabase PostgreSQL
- Supabase Storage

## Deployment

- Render

---

# 🏗️ Project Architecture

```text
             Citizens
                 │
                 ▼
        React + Vite Frontend
                 │
        REST API (Express.js)
                 │
                 ▼
      Supabase PostgreSQL Database
                 │
                 ▼
         Supabase Storage
```

---

# 📸 Screenshots

## Login Page

![Login](docs/images/login.png)

---

## Citizen Dashboard

![Dashboard](docs/images/dashboard.png)

---

## Analytics Dashboard

![Analytics](docs/images/analytics.png)

---

# 🚀 Live Demo

### Frontend

https://civicconnect-09q2.onrender.com

### Backend API

https://civicconnect-api-4c4m.onrender.com

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/revanth4272/CivicConnect.git
```

---

## Install Frontend

```bash
cd client
npm install
npm run dev
```

---

## Install Backend

```bash
cd server
npm install
npm start
```

---

# 📂 Folder Structure

```text
CivicConnect
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── controllers
│   ├── middleware
│   ├── routes
│   ├── config
│   ├── utils
│   └── package.json
│
└── README.md
```

---

# 🔒 Authentication

- JWT Authentication
- Role-Based Authorization
- Protected Routes
- Admin Middleware
- Secure API Access

---

# 📈 Future Enhancements

- AI Complaint Categorization
- Complaint Priority Prediction
- Geo-location Based Complaints
- Interactive Heatmaps
- Email Notifications
- Mobile Application
- Government Department Dashboard
- Razorpay Payment Gateway Integration

---

# 👨‍💻 Author

### Soda Venkata Revanth Reddy

🔗 GitHub

https://github.com/revanth4272

🔗 LinkedIn

https://www.linkedin.com/in/soda-venkata-revanth-reddy

---

# ⭐ Support

If you found this project useful, consider giving it a **⭐ Star** on GitHub.

It motivates me to continue building better open-source projects.
