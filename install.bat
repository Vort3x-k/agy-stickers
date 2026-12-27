@echo off
setlocal
cd /d "%~dp0"
echo [AGY Stickers] Starting interactive installer...
set "NODE_BIN="
where node >nul 2>nul && set "NODE_BIN=node"
if not defined NODE_BIN if exist "%ProgramFiles%\nodejs\node.exe" set "NODE_BIN=%ProgramFiles%\nodejs\node.exe"
if not defined NODE_BIN if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" set "NODE_BIN=%LOCALAPPDATA%\Programs\nodejs\node.exe"
if not defined NODE_BIN if exist "%USERPROFILE%\scoop\shims\node.exe" set "NODE_BIN=%USERPROFILE%\scoop\shims\node.exe"
if not defined NODE_BIN (
  echo [ERROR] Node.js 20+ was not found in PATH.
  echo Please install Node.js LTS from https://nodejs.org/ and retry.
  pause
  exit /b 1
)
"%NODE_BIN%" -e "process.exit(parseInt(process.versions.node,10)>=20?0:1)" >nul 2>nul || (
  echo [ERROR] Node.js 20+ is required. Please upgrade Node.js LTS from https://nodejs.org/ and retry.
  pause
  exit /b 1
)
chcp 65001 >nul 2>nul
"%NODE_BIN%" "%~dp0dist\cli.mjs" install --interactive %*
set "EXIT_CODE=%errorlevel%"
echo.
if not "%EXIT_CODE%"=="0" (
  echo [Hint] Close Antigravity completely, or right-click install.bat and select "Run as administrator", then retry.
)
pause
exit /b %EXIT_CODE%
