@echo off
title Khoi Chay MERN Editable App
echo ===================================================
echo     DANG KHOI CHAY MERN EDITABLE APP BUILDER
echo ===================================================
echo.

echo 1. Dang khoi dong Backend Server (Port 5000)...
start "Backend Server (Port 5000)" cmd /k "cd server && npm run dev"

timeout /t 3 /nobreak >nul

echo 2. Dang khoi dong Frontend React (Port 5173)...
start "Frontend Client (Port 5173)" cmd /k "cd client && npm run dev"

timeout /t 3 /nobreak >nul

echo 3. Dang mo trinh duyet...
start http://localhost:5173

echo.
echo ===================================================
echo   Ung dung da duoc mo tai: http://localhost:5173
echo ===================================================