@echo off
title The City Above the Clouds
cd /d "%~dp0"
where powershell >nul 2>nul || (echo Windows PowerShell was not found. & pause & exit /b 1)
powershell -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\serve.ps1" %*
if errorlevel 1 pause
