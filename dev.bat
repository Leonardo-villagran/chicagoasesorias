@echo off
setlocal
cd /d "%~dp0"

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
