# Start all services: RodeCODEX backend, frontend, and iflix quiz app
# Run this script to start everything in one command

$ErrorActionPreference = "Continue"

Write-Host "================================" -ForegroundColor Cyan
Write-Host "🚀 Starting RoadCODEX Full Stack" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Define paths relative to this script's location
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendPath = Join-Path $scriptDir "roadcodex_converted\roadcodex_converted\backend"
$frontendPath = Join-Path $scriptDir "roadcodex_converted\roadcodex_converted\frontend"
$iflixPath = Join-Path $scriptDir "..\driving-rules-exam-main"

# Check if paths exist
if (-not (Test-Path $backendPath)) {
    Write-Host "❌ ERROR: Backend path not found: $backendPath" -ForegroundColor Red
    exit 1
}
if (-not (Test-Path $frontendPath)) {
    Write-Host "❌ ERROR: Frontend path not found: $frontendPath" -ForegroundColor Red
    exit 1
}
if (-not (Test-Path $iflixPath)) {
    Write-Host "⚠️  WARNING: iflix path not found: $iflixPath" -ForegroundColor Yellow
    Write-Host "   Make sure driving-rules-exam-main folder exists as a sibling." -ForegroundColor Yellow
    $skipIflix = $true
}

# Start Backend
Write-Host "📍 Starting Backend (port 5001)..." -ForegroundColor Yellow
Start-Process PowerShell -ArgumentList "-NoExit -Command `"cd '$backendPath'; npm start`"" -WindowName "RoadCODEX Backend"
Start-Sleep -Seconds 2

# Start Frontend
Write-Host "📍 Starting Frontend (port 3000)..." -ForegroundColor Yellow
Start-Process PowerShell -ArgumentList "-NoExit -Command `"cd '$frontendPath'; npm start`"" -WindowName "RoadCODEX Frontend"
Start-Sleep -Seconds 2

# Start iflix Quiz App
if (-not $skipIflix) {
    Write-Host "📍 Starting iflix Quiz App (port 5173)..." -ForegroundColor Yellow
    Start-Process PowerShell -ArgumentList "-NoExit -Command `"cd '$iflixPath'; npm start`"" -WindowName "iflix Quiz App"
    Start-Sleep -Seconds 2
} else {
    Write-Host "⏭️  Skipping iflix (folder not found)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "✅ All services starting..." -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "🌐 Frontend: http://localhost:3000" -ForegroundColor Magenta
Write-Host "🔧 Backend:  http://localhost:5001" -ForegroundColor Magenta
Write-Host "📚 Quiz:     http://localhost:5173" -ForegroundColor Magenta
Write-Host ""
Write-Host "Tip: Click 'Test Your Sense' button in the app to open the quiz!" -ForegroundColor Cyan
Write-Host ""
