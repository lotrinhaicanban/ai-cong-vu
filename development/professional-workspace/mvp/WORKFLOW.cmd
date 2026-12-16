@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if not errorlevel 1 (
  py -3 -E -s -B -X utf8 workflow_launcher.py
) else (
  where python >nul 2>nul
  if errorlevel 1 (
    echo Python 3.10+ with Tk is required. No online installation is attempted.
    pause
    exit /b 2
  )
  python -E -s -B -X utf8 workflow_launcher.py
)
if errorlevel 1 pause
endlocal
