@echo off
setlocal
cd /d "%~dp0"
py -3.13 -I -m pip install --only-binary=:all: --disable-pip-version-check --target runtime python-docx==1.2.0 lxml==6.2.1 PyMuPDF==1.27.1 typing-extensions==4.15.0
pause
