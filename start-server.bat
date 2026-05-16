@echo off
REM Quick Start Guide for CodeStruct Academy on Windows

cls
echo ================================================
echo 🚀 CodeStruct Academy - Quick Start Server
echo ================================================
echo.
echo Developed by: SHAIK LALU BASHA
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo ✅ Python found. Starting server...
    echo.
    echo 📍 Open your browser and visit: http://localhost:8000
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
) else (
    echo ❌ Python not found!
    echo.
    echo Please install Python 3 from: https://www.python.org/downloads/
    echo.
    echo After installation, run this file again.
    pause
)
