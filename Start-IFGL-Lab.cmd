@echo off
cd /d "%~dp0"
echo Starting IFGL Refractory Lab at http://127.0.0.1:4318/
echo Keep this window open while using the application.
node server.mjs
pause
