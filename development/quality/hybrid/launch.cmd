@echo off
setlocal
cd /d "%~dp0"
if not exist "runtime\docx\__init__.py" (
 echo Run setup-once.cmd first.
 pause
 exit /b 1
)
py -3.13 -I -B -c "import sys,runpy;sys.path.insert(0,'runtime');runpy.run_path('development/quality/hybrid/inspector.py',run_name='__main__')"
if errorlevel 1 pause
