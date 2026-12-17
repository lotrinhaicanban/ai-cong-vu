@echo off
setlocal
cd /d "%~dp0"
echo QA OFFLINE - SYNTHETIC TRAINING ONLY. NO AI API OR RELEASE.
choice /c YN /m "Run the deterministic tests and export synthetic Office QA files"
if errorlevel 2 exit /b 2
set "OUT=%CD%\qa-readiness-%RANDOM%-%RANDOM%"
echo Output directory: "%OUT%"
where py >nul 2>nul
if not errorlevel 1 (
  py -3 -E -s -B -X utf8 tests\qa_readiness.py --confirm-synthetic --out "%OUT%"
) else (
  where python >nul 2>nul
  if errorlevel 1 (
    echo Python 3.10+ is required. No automatic installation.
    pause
    exit /b 2
  )
  python -E -s -B -X utf8 tests\qa_readiness.py --confirm-synthetic --out "%OUT%"
)
set "RC=%ERRORLEVEL%"
echo Exit code: %RC%
echo Output directory: "%OUT%"
pause
endlocal & exit /b %RC%
