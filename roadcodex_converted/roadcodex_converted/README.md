RoadCODEX - Converted React + Backend
Structure:
- backend/  (existing Express/Mongo backend)
- frontend/ (React app)

How to run locally:
1. Install dependencies for backend:
   cd backend
   npm install

2. Install frontend dependencies and build:
   cd ../frontend
   npm install
   npm run build

3. Start backend (it will serve the frontend build):
   cd ../backend
   # create a .env file with MONGODB_URI and JWT_SECRET and PORT if needed
   npm start

Notes:
- The frontend is a converted React app preserving original HTML/CSS styling.
- Make sure MongoDB URI in backend/.env is set to a running MongoDB instance.
