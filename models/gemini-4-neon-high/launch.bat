@echo off
setlocal
cd /d "%~dp0"

title The City Above the Clouds - Launcher

echo ========================================================
echo   THE CITY ABOVE THE CLOUDS  ^|  Aethelgard 3D Launcher
echo ========================================================
echo.

REM Check for Node.js in PATH or standard per-user install location
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
  if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" (
    set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
  )
)

where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  if not exist "node_modules\three" (
    echo [1/2] Installing dependencies via npm...
    call npm install --no-audit --no-fund
  )
  echo [2/2] Starting Vite development server on http://127.0.0.1:5173 ...
  start "" http://127.0.0.1:5173
  call npm run dev
  goto :eof
)

REM Fallback: serve prebuilt production bundle via Python if Node.js is absent
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  if exist "..\..\docs\neon\index.html" (
    echo Node.js not found on PATH; serving prebuilt bundle via Python on http://127.0.0.1:5173 ...
    start "" http://127.0.0.1:5173
    python -m http.server 5173 --directory "..\..\docs\neon" --bind 127.0.0.1
    goto :eof
  )
)

echo ERROR: Neither Node.js nor Python was found.
echo Please install Node.js LTS from https://nodejs.org/ and run launch.bat again.
pause
