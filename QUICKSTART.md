# 🚀 RoadCODEX Quick Start Guide

## Setup

### Prerequisites
- Node.js 14+ installed
- npm installed

### Installation

1. **Clone this repository:**
   ```bash
   git clone https://github.com/dakhila201105/RodeCODEX.git
   cd final_level1
   ```

2. **Clone the iflix quiz app** (in the parent directory):
   ```bash
   cd ..
   git clone https://github.com/<your-username>/driving-rules-exam-main.git
   cd final_level1
   ```

3. **Install dependencies** (optional - scripts will do this):
   ```bash
   cd roadcodex_converted/roadcodex_converted/backend && npm install
   cd ../frontend && npm install
   cd ../../..
   cd ../driving-rules-exam-main && npm install
   ```

## Running Everything at Once

Choose **one** of the following:

### Option 1: Windows Batch File (Easiest)
Simply **double-click** `start-all.bat` in the project folder.

### Option 2: PowerShell
Open PowerShell in the project folder and run:
```powershell
.\start-all.ps1
```

### Option 3: Manual (Separate Terminals)
Open 3 separate terminal windows and run:

**Terminal 1 - Backend:**
```bash
cd roadcodex_converted/roadcodex_converted/backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd roadcodex_converted/roadcodex_converted/frontend
npm start
```

**Terminal 3 - iflix Quiz App:**
```bash
cd ../../../driving-rules-exam-main
npm start
```

## Access the Application

Once all services are running:

- **Main App**: http://localhost:3000
- **Backend API**: http://localhost:5001
- **Quiz App**: http://localhost:5173 (loaded inside the main app)

## Project Structure

```
final_level1/
├── start-all.bat          ← Run this to start everything
├── start-all.ps1          ← Alternative PowerShell script
├── QUICKSTART.md          ← This file
└── roadcodex_converted/
    └── roadcodex_converted/
        ├── backend/       ← Node.js/Express API (port 5001)
        └── frontend/      ← React app (port 3000)

../driving-rules-exam-main/
└── iflix Quiz App (port 5173)
```

## Troubleshooting

### "Command not found: npm"
- Make sure Node.js is installed: `node --version`
- Restart your terminal if you just installed Node.js

### Scripts won't start
- Make sure the folder structure matches the guide above
- Check that all node_modules are installed

### iflix Quiz not loading
- Ensure `driving-rules-exam-main` folder exists as a sibling to `final_level1`
- The main app and backend can still run without it

## Features

✅ Vehicle selection (Fury Car, Lagoon Car)  
✅ Difficulty levels (Beginner, Intermediate, Advanced, Free Drive)  
✅ Unity driving simulator  
✅ Indian driving rules quiz  
✅ User authentication (Login/Register)  

---

**Happy coding! 🚗💻**
