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
set "NODE_MAJOR=0"
for /f "tokens=1 delims=.v" %%v in ('"%NODE_BIN%" -v 2^>nul') do set "NODE_MAJOR=%%v"
if %NODE_MAJOR% LSS 20 (
  echo [ERROR] Node.js 20+ is required. Please upgrade Node.js LTS from https://nodejs.org/ and retry.
  pause
  exit /b 1
)
chcp 65001 >nul 2>nul
"%NODE_BIN%" "%~dp0dist\cli.mjs" install --interactive %*
set "EXIT_CODE=%errorlevel%"
echo.
if not "%EXIT_CODE%"=="0" (
  echo [Hint] Please close Antigravity completely and double-click install.bat again.
)
pause
exit /b %EXIT_CODE%
