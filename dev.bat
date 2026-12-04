@echo off
setlocal
set "APP_DIR=%~dp0"
if "%APP_DIR:~-1%"=="\" set "APP_DIR=%APP_DIR:~0,-1%"
cd /d "%APP_DIR%"

if /i not "%~1"=="--external" (
    set "WT_BIN="
    for %%I in (wt.exe) do if not "%%~$PATH:I"=="" set "WT_BIN=%%~$PATH:I"
    if not defined WT_BIN if exist "%LocalAppData%\Microsoft\WindowsApps\wt.exe" (
        set "WT_BIN=%LocalAppData%\Microsoft\WindowsApps\wt.exe"
    )
    if defined WT_BIN (
        start "" "%WT_BIN%" -w new -d "%APP_DIR%" --title "Chicago y Macfarlane - Dev" cmd /k "dev.bat --external"
    ) else (
        start "Chicago y Macfarlane - Dev" /D "%APP_DIR%" cmd /k "dev.bat --external"
    )
    exit /b 0
)

title Chicago y Macfarlane - Dev (http://localhost:3023)

where pnpm >nul 2>&1
if errorlevel 1 (
    echo [ERROR] No se encontro pnpm en el sistema.
    echo Instala pnpm con: npm install -g pnpm
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Instalando dependencias con pnpm...
    call pnpm install
    if errorlevel 1 (
        echo [ERROR] Fallo la instalacion de dependencias.
        pause
        exit /b 1
    )
)

echo Iniciando servidor de desarrollo en http://localhost:3023 ...
call pnpm dev --port 3023 --open
endlocal
