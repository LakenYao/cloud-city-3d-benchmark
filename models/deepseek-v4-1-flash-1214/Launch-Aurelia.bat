@echo off
setlocal
cd /d "%~dp0"
title AURELIA - The City Above the Clouds

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Node.js 18 or newer is required to run AURELIA.
  echo   Install it from https://nodejs.org/ and double-click this file again.
  echo.
  pause
  exit /b 1
)

echo.
echo   Preparing dependencies for this computer...
echo.
call npm install --no-audit --no-fund
if errorlevel 1 (
  if not exist "node_modules\" (
    echo.
    echo   npm install failed. Check your internet connection and try again.
    echo.
    pause
    exit /b 1
  )
  echo   npm reported a problem; trying the existing node_modules anyway...
)

echo.
echo   Opening AURELIA - The City Above the Clouds in your browser...
echo   Keep this window open while exploring. Press Ctrl+C here to stop the server.
echo.
call npm run start
if errorlevel 1 (
  echo.
  echo   Dev server could not start. Building a production bundle instead...
  call npm run build
  if errorlevel 1 (
    pause
    exit /b 1
  )
  call npm run preview -- --open
)
pause
endlocal
