@echo off
echo ============================================
echo URL Shortener - Development Environment
echo ============================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

:: Check if .NET is installed
where dotnet >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] .NET SDK is not installed!
    echo Please install .NET 8.0 SDK from https://dotnet.microsoft.com/download
    pause
    exit /b 1
)

echo [INFO] Node.js and .NET SDK found!
echo.

:: Install frontend dependencies
echo [1/2] Installing frontend dependencies...
cd frontend
if not exist "node_modules" (
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ERROR] Failed to install frontend dependencies
        pause
        exit /b 1
    )
) else (
    echo [INFO] node_modules already exists, skipping npm install
)
cd ..

:: Restore backend dependencies
echo.
echo [2/2] Restoring backend dependencies...
cd TestInforce\TestInforce
call dotnet restore
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to restore backend dependencies
    cd ..\..
    pause
    exit /b 1
)
cd ..\..

echo.
echo ============================================
echo Setup completed successfully!
echo ============================================
echo.
echo To start the application:
echo.
echo 1. Backend:  cd TestInforce\TestInforce ^&^& dotnet run
echo 2. Frontend: cd frontend ^&^& npm run dev
echo.
echo Or use start-dev.bat to run both automatically
echo.
pause
