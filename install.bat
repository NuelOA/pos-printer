@echo off
REM Kwikbi Print Server Installation Script
REM For Windows

echo ================================
echo Kwikbi Print Server Setup
echo ================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X Node.js is not installed
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js found
node --version
echo [OK] npm found
npm --version
echo.

REM Install dependencies
echo Installing dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo X Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [OK] Dependencies installed successfully
echo.

echo ================================
echo [OK] Setup Complete!
echo ================================
echo.
echo Next steps:
echo 1. Connect your thermal printer via USB
echo 2. Run: npm start
echo 3. Click 'Test Print' to verify
echo.
echo For more help, see SETUP.md
echo.
pause
