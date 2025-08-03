@echo off
echo Starting SwapCycle Development Servers...
echo.

echo Starting Express Backend (Port 5000)...
start "Express Backend" cmd /k "cd /d server && npm start"

timeout /t 3 /nobreak >nul

echo Starting AI Agent (Port 8000)...
start "AI Agent" cmd /k "cd /d ai-agent && python main.py"

timeout /t 3 /nobreak >nul

echo Starting React Frontend (Port 3000)...
start "React Frontend" cmd /k "cd /d client && npm start"

echo.
echo All servers are starting up!
echo - Express Backend: http://localhost:5000
echo - AI Agent: http://localhost:8000  
echo - React Frontend: http://localhost:3000
echo.
echo Press any key to close this window...
pause >nul
