@echo off
title Acuarela Studio
cd /d "%~dp0"

if not exist ".env.local" (
  if exist ".env.example" (
    copy /Y ".env.example" ".env.local" >nul
  )
)

netstat -ano | findstr ":3000 " | findstr "LISTENING" >nul 2>&1
if %errorlevel%==0 (
  start "" "http://localhost:3000"
  exit /b 0
)

echo Iniciando Acuarela Studio en http://localhost:3000 ...
echo No cierres esta ventana mientras estes pintando.
start /b cmd /c "timeout /t 2 /nobreak >nul && start "" "http://localhost:3000""

if exist ".next\BUILD_ID" (
  call npm.cmd run start
) else (
  call npm.cmd run dev
)
