@echo off
setlocal
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\deploy-cf.ps1" %*
if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] Cloudflare Pages deployment failed with exit code %ERRORLEVEL%.
    pause
    exit /b %ERRORLEVEL%
)
endlocal
