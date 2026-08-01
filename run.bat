@echo off
title Ticket Bot Website
color 0B

cd /d "%~dp0"

echo Starting local web server...
echo.

start http://localhost:8000

python -m http.server 8000

pause