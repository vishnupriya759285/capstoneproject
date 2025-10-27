@echo off
cd /d "%~dp0\backend"
echo Starting backend server...
echo Current directory: %cd%
node server.js
pause