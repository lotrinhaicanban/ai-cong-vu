@echo off
setlocal
chcp 65001 >nul
pushd "%~dp0"
echo SK06 - DU THAO DAO TAO - chi chay mau gia lap kem theo.
where py >nul 2>nul
if errorlevel 1 (
  python demo.py
) else (
  py -3 demo.py
)
if errorlevel 1 echo Khong the chay. Can Python 3.9+ va quyen ghi thu muc.
popd
pause
