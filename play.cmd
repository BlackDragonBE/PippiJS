@echo off
title Pippi Langkous - close this window to stop
setlocal
rem The browser stores the settings per address (including the port), so the port must never change.
set PORT=37480
start "" "http://127.0.0.1:%PORT%/"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\serve.ps1" -Port %PORT%
if errorlevel 1 pause
