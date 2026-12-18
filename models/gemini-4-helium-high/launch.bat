@echo off
title The City Above the Clouds - Aurelia
cd /d "%~dp0"
echo.
echo   ============================================================
echo     THE CITY ABOVE THE CLOUDS  -  Interactive 3D Benchmark
echo   ============================================================
echo.
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Starting local HTTP server at http://127.0.0.1:8085 ...
    start "" "http://127.0.0.1:8085"
    python -m http.server 8085 --bind 127.0.0.1
    goto :eof
)
where npx >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Starting Vite dev server ...
    npx vite --port 8085 --open
    goto :eof
)
echo ERROR: Neither Python nor Node.js/npx was found in PATH.
pause
