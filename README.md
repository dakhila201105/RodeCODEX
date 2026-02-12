# 🚦 RoadCODEX

A full-stack driving simulation and education platform with vehicle selection, difficulty levels, a Unity-based driving game, and an integrated Indian driving rules quiz.

## 📋 Features

- ✅ User authentication (Login/Register)
- ✅ Vehicle selection (Fury Car, Lagoon Car)
- ✅ Difficulty levels (Beginner, Intermediate, Advanced, Free Drive)
- ✅ Unity-based driving simulator
- ✅ Integrated Indian driving rules quiz
- ✅ MongoDB user database

## 🛠 Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, JWT Authentication
- **Frontend**: React 18, React Scripts
- **Game**: Unity WebGL
- **Quiz**: Separate Vite/React application

## 📁 Project Structure

```
RodeCODEX/
├── backend/          (Node.js API - port 5001)
├── frontend/         (React app - port 3000)
├── start-all.bat     (Windows startup script)
└── start-all.ps1     (PowerShell startup script)
```

## ⚡ Quick Start (All-in-One)

### Prerequisites
- Node.js 14+ and npm

### Option 1: Automatic (Windows)
**Double-click** `start-all.bat` in the project root.

### Option 2: Automatic (PowerShell)
```powershell
.\start-all.ps1
```

### Option 3: Manual (3 Terminals)

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm start
```

**Terminal 3 - Quiz App** (in separate repo):
```bash
cd ../driving-rules-exam-main
npm install
npm start
```

## 🌐 Access the Application

- **Main App**: http://localhost:3000
- **Backend API**: http://localhost:5001
- **Quiz**: http://localhost:5173 (loaded inside main app)

## 📦 Dependencies

### Backend
- express, mongoose, cors, bcrypt, jsonwebtoken, dotenv

### Frontend
- react, react-dom, react-scripts

## 🔐 Environment Variables

Create a `.env` file in the `backend/` folder:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/userdata
PORT=5001
```

## 🎮 Related Repository

The quiz application is in a separate repo:
```bash
git clone https://github.com/dakhila201105/driving-rules-exam-main.git
```

Keep it as a sibling folder for the startup scripts to work properly.

## 📝 Notes

- The frontend is a React conversion preserving original HTML/CSS styling
- MongoDB connection is optional (app will run without it)
- Ensure both RodeCODEX and driving-rules-exam-main are in the same parent directory for auto-startup to work
