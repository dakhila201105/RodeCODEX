@echo off
REM Start all services: RodeCODEX backend, frontend, and iflix quiz app
REM Double-click this file to start everything

echo.
echo ================================
echo  Starting RoadCODEX Full Stack
echo ================================
echo.

REM Get the directory where this script is located
set SCRIPT_DIR=%~dp0

set BACKEND_PATH=%SCRIPT_DIR%roadcodex_converted\roadcodex_converted\backend
set FRONTEND_PATH=%SCRIPT_DIR%roadcodex_converted\roadcodex_converted\frontend

REM iflix quiz app should be in a sibling folder (../driving-rules-exam-main)
set IFLIX_PATH=%SCRIPT_DIR%..\driving-rules-exam-main

REM Check if paths exist
if not exist "%BACKEND_PATH%" (
    echo ERROR: Backend path not found: %BACKEND_PATH%
    echo Make sure the folder structure is correct.
    pause
    exit /b 1
)

if not exist "%FRONTEND_PATH%" (
    echo ERROR: Frontend path not found: %FRONTEND_PATH%
    echo Make sure the folder structure is correct.
    pause
    exit /b 1
)

if not exist "%IFLIX_PATH%" (
    echo WARNING: iflix path not found: %IFLIX_PATH%
    echo Make sure driving-rules-exam-main folder exists as a sibling.
    echo Only backend and frontend will start.
    set SKIP_IFLIX=1
)

REM Start Backend
echo Starting Backend (port 5001)...
start "RoadCODEX Backend" cmd /k "cd /d %BACKEND_PATH% && npm start"
timeout /t 2 /nobreak

REM Start Frontend
echo Starting Frontend (port 3000)...
start "RoadCODEX Frontend" cmd /k "cd /d %FRONTEND_PATH% && npm start"
timeout /t 2 /nobreak

REM Start iflix Quiz App
if not "%SKIP_IFLIX%"=="1" (
    echo Starting iflix Quiz App (port 5173)...
    start "iflix Quiz App" cmd /k "cd /d %IFLIX_PATH% && npm start"
    timeout /t 2 /nobreak
) else (
    echo Skipping iflix (not found at %IFLIX_PATH%)
)

echo.
echo ================================
echo  All services starting...
echo ================================
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5001
echo Quiz:     http://localhost:5173
echo.
echo Tip: Click 'Test Your Sense' button in the app to open the quiz!
echo.
pause
