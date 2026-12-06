# TaskFlow - Project & Task Management Application

## Selected Database & Tech Stack
- **Frontend:** React (Vite), React Router, HTML/CSS
- **Backend:** Node.js, Express.js (`GET /api/health`)
- **Database:** PostgreSQL (or MySQL)
- **Schema:** Users, Projects, and Tasks (`Tasks.assigned_user_id` is optional / NULL)

## Folder Structure
- `frontend/` - Core UI screens and navigation
- `backend/` - Express server (`server.js`), `/api/health`, and `schema.sql`

## How to Run Locally
### Backend
- Run `cd backend`, `npm install`, and `node server.js`
- Check `http://localhost:5000/api/health`

### Frontend
- Run `cd frontend`, `npm install`, and `npm run dev`
- Open `http://localhost:5173/`

## Starter Deployment & Blocker Note
- **Hosting Steps:** Planned frontend hosting on Vercel/Netlify and backend hosting on Render.
- **Blocker Note:** Cloud database and live deployment setup are pending; local frontend, Express `/api/health`, and SQL schema are ready locally.