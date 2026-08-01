@echo off
title Ticket Bot Website - Installer
color 0A

echo ===============================
echo   Ticket Bot Website Installer
echo ===============================
echo.

python --version >nul 2>&1

if %errorlevel% neq 0 (
    echo Python is not installed.
    echo.
    echo Please install Python from:
    echo https://python.org/downloads
    echo.
    pause
    exit
)

echo Python detected.
echo.

echo Installation complete.
echo.
echo Run run.bat to start the website.

pause