@echo off
echo Stopping all Node.js processes...
taskkill /F /IM node.exe /T >nul 2>&1
timeout /t 2 >nul
echo All Node processes stopped.
echo.
echo Starting services...
start "Events Service" cmd /k "cd events-service && npm start"
timeout /t 3 >nul
start "Notifications Service" cmd /k "cd notifications-service && npm start"
timeout /t 3 >nul
start "API Gateway" cmd /k "cd api-gateway && npm start"
echo.
echo ✓ All services started!
echo.
echo Services running on:
echo   - Events Service: http://localhost:3001
echo   - Notifications Service: http://localhost:3002
echo   - API Gateway: http://localhost:3000
echo.
pause
