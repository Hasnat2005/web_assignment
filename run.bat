@echo off
cd /d "%~dp0"
where npm >nul 2>nul || (echo Install Node.js LTS from nodejs.org first & pause & exit /b)
start "Backend" cmd /k "cd backend && npm install && npm start"
start "Frontend" cmd /k "cd frontend && npm install && npm run dev"
