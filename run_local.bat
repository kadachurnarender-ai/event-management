@echo off
echo Starting Event Management System...

start "Backend Server" cmd /k "cd backend && mvn spring-boot:run"
start "Frontend Client" cmd /k "cd frontend && npm run dev"

echo Backend running on http://localhost:8081
echo Frontend running on http://localhost:5173
echo.
echo Press any key to exit this launcher (servers will keep running)...
pause >nul
