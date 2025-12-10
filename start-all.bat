@echo off
echo Demarrage des services...
start "Events" cmd /k "cd events-service && npm start"
timeout /t 3
start "Notifications" cmd /k "cd notifications-service && npm start"
timeout /t 3
start "Gateway" cmd /k "cd api-gateway && npm start"
echo Services demarres!
pause
