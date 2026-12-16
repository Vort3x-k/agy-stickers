@echo off
setlocal
chcp 65001 >nul 2>&1
echo [AGY Stickers] Uninstalling plugin (data kept)...
where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js 18+ is required. Please install Node.js from https://nodejs.org/
  pause
  exit /b 1
)
node "%~dp0dist\cli.mjs" uninstall --interactive %*
if errorlevel 1 (
  echo [ERROR] Operation failed. See message above.
  pause
  exit /b 1
)
echo [OK] Done.
pause
