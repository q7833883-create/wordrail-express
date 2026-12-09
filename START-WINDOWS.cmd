@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Please install Node.js 22.12+ ^(24 recommended^) and reopen this launcher.
  pause
  exit /b 1
)
node "tools\serve-dist.mjs" %*
if errorlevel 1 pause
