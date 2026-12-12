# TaskFlow - Week 4 MVP (Authentication & Project Management)

## Overview
TaskFlow is a full-stack web application built with React (Vite), Node.js, Express, and MySQL. Week 4 covers user authentication and project management (CRUD with user ownership).

## Tech Stack
- Frontend: React, Vite, Fetch API
- Backend: Node.js, Express, JWT, bcrypt
- Database: MySQL

## Environment Variables (backend/.env)
Create a .env file inside backend/ (do not commit .env to GitHub):

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=taskflow_db
JWT_SECRET=your_jwt_secret

## Setup & Run Locally
1. Import backend/schema.sql into MySQL.
2. Start backend:
   cd backend
   npm install
   node server.js
3. Start frontend:
   cd frontend
   npm install
   npm run dev

## API Endpoints & Behavior
- Auth: POST /api/auth/register, POST /api/auth/login (returns JWT token; protected routes verify token and attach req.user).
- Projects:
  - GET /api/projects - Fetch projects belonging to the authenticated user.
  - POST /api/projects - Create a new project for the authenticated user.
  - PUT /api/projects/:id - Update a project owned by the authenticated user.
  - DELETE /api/projects/:id - Delete a project owned by the authenticated user (returns 403/404 if not owned by user or not found).