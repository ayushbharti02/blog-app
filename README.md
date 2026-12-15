# Blog App — Full-Stack MERN Blogging Platform

A full-stack blogging application built with **React (Vite), Node.js, Express, and MongoDB Atlas** featuring JWT authentication, blog publishing, search, tags, likes, and user profiles.

## Live Links
- **Live App:** [YOUR_BLOG_VERCEL_URL](https://bloghub-ayush.vercel.app/)
- **Backend API (Health Check):** [blog-app-bkg9.onrender.com/api/health](https://blog-app-bkg9.onrender.com/api/health)

---

## Tech Stack
- **Frontend:** React 19, Vite, Bootstrap, Fetch API
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, express-validator
- **Deployment:** Vercel (Client), Render (Server), MongoDB Atlas (Database)

---

## Features
- **Authentication:** User registration, login, persistent sessions with JWT, and password hashing with bcrypt.
- **Blog Management:** Create and publish blogs with title, summary, content, tags, auto-generated slugs, and estimated read time.
- **Discovery & Engagement:** Real-time search across blog titles/content, tag badges, and like/unlike toggle with live like counts.
- **User Profiles:** View and update username and bio.

---

## Project Structure
```text
blog-app/
├── client-side/      # React + Vite frontend
└── server-side/      # Express + MongoDB REST API
