# Campus Event Registration System

React (Vite), Node.js, Express, MongoDB and Mongoose app to manage campus events and register students.

**Student:** Dhruv Sharma, 2500320100459

## Run locally
Needs Node 18+ and MongoDB (local or Atlas).

    cd backend
    cp .env.example .env     # set MONGO_URI
    npm install
    npm start                # http://localhost:5000

    cd frontend              # second terminal
    cp .env.example .env
    npm install
    npm run dev              # http://localhost:5173

## API
| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/events | Add event |
| GET | /api/events | List events |
| DELETE | /api/events/:id | Delete event and its registrations |
| POST | /api/registrations | Register student |
| GET | /api/registrations | List registrations with event details |

## Deploy on Render
1. Create a MongoDB Atlas cluster and allow Render to connect (Network Access).
2. **Web Service** (backend): Root Directory `backend`, Build `npm install`, Start `npm start`, env `MONGO_URI`.
3. **Static Site** (frontend): Root Directory `frontend`, Build `npm install && npm run build`, Publish `dist`, env `VITE_API_URL=https://<backend-name>.onrender.com/api`.

## Project Links
- GitHub: https://github.com/idhruvx18/fsd3-mt2
- Frontend (live): https://fsd3-mt2-frontend-f9g9.onrender.com
- Backend API (live): https://fsd3-mt2-w4qu.onrender.com
