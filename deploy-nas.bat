@echo off
setlocal
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\deploy-nas.ps1" %*
if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] NAS deployment failed with exit code %ERRORLEVEL%.
    pause
    exit /b %ERRORLEVEL%
)
endlocal
