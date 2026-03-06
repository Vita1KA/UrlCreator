@echo off
echo Starting URL Shortener Development Servers...
echo.

:: Start Backend in new window
echo [INFO] Starting Backend on http://localhost:5000
start "Backend API" cmd /k "cd TestInforce\TestInforce && dotnet run"

:: Wait a few seconds for backend to start
timeout /t 5 /nobreak >nul

:: Start Frontend in new window
echo [INFO] Starting Frontend on http://localhost:5173
start "Frontend React" cmd /k "cd frontend && npm run dev"

echo.
echo ============================================
echo Both servers are starting...
echo ============================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo Swagger:  http://localhost:5000/swagger
echo.
echo Press any key to stop all servers...
pause >nul

:: Kill processes (this will close the cmd windows)
taskkill /FI "WindowTitle eq Backend API*" /T /F >nul 2>&1
taskkill /FI "WindowTitle eq Frontend React*" /T /F >nul 2>&1

echo.
echo [INFO] Servers stopped
