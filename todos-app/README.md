📝 Todoist App – React + Vite + Firebase

A modern Todoist-style web application built using React + Vite, styled with Tailwind CSS, and powered by Firebase for authentication and database services.

This project focuses on clean UI, smooth user experience, and real-time data handling.

🚀 Tech Stack

Frontend: React + Vite

Styling: Tailwind CSS

Authentication: Firebase Authentication (Email & Password)

Database: Firebase Firestore

Routing: React Router DOM

✨ Features

🔐 User Authentication (Sign Up & Login)

🗂️ Create, Read, Update, Delete Todos (CRUD)

🔒 Protected Routes

🎨 Clean & responsive UI with multiple color themes

⚡ Fast performance with Vite HMR

📁 Project Structure
src/
│── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Sidebar.jsx
│   ├── ProtectedRoute.jsx
│   └── TodoModal.jsx
│
│── pages/
│   ├── Login.jsx
│   ├── Signup.jsx
│   └── Todos.jsx
│
│── services/
│   ├── auth.services.js
│   └── todo.services.js
│
│── firebase/
│   └── firebase.config.js
│
│── App.jsx
│── main.jsx

🔧 Firebase Setup

Create a project in Firebase Console

Add a Web App

Copy the Firebase config and paste it into:

src/firebase/firebase.config.js


Enable Authentication

Sign-in method → Email/Password → Enable

Create Cloud Firestore

Start in Test Mode (for development)

Choose nearest location

▶️ Getting Started
Install dependencies
npm install

Run development server
npm run dev

Build for production
npm run build

🎨 UI Customization

Modify Login UI → src/pages/Login.jsx

Modify Signup UI → src/pages/Signup.jsx

Modify Todo UI → src/pages/Todos.jsx

Global styles → tailwind.config.js

Each page can have its own color theme and layout without affecting others.

🧠 Learning Outcomes

Firebase Authentication integration

Firestore database operations

React protected routes

Component-based UI design

Tailwind CSS styling best practices

📌 Future Improvements

Email verification

Password reset

Dark/Light theme toggle

Drag & drop todos

User profile section