@echo off
cd /d "%~dp0"
set PYTHONDONTWRITEBYTECODE=1
py -3 demo.py
if errorlevel 1 pause
