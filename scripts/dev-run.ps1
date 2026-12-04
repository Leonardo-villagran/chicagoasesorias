$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $root

$port = 3023

$connections = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue |
    Where-Object { $_.State -eq 'Listen' -and $_.OwningProcess -gt 4 }

if ($connections) {
    $targetPids = $connections | Select-Object -ExpandProperty OwningProcess -Unique
    foreach ($procId in $targetPids) {
        if ($procId -ne $PID) {
            Write-Host "Deteniendo proceso previo en puerto $port (PID $procId)..." -ForegroundColor Yellow
            Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
        }
    }
    for ($i = 0; $i -lt 10; $i++) {
        Start-Sleep -Milliseconds 300
        $stillListening = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
        if (-not $stillListening) { break }
    }
}

if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) {
    Write-Host '[ERROR] No se encontro pnpm en el sistema. Instalalo con: npm install -g pnpm' -ForegroundColor Red
    exit 1
}

if (-not (Test-Path -LiteralPath (Join-Path $root 'node_modules'))) {
    Write-Host 'Instalando dependencias con pnpm...' -ForegroundColor Cyan
    pnpm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host '[ERROR] Fallo la instalacion de dependencias.' -ForegroundColor Red
        exit $LASTEXITCODE
    }
}

Write-Host "Iniciando servidor de desarrollo en http://localhost:$port ..." -ForegroundColor Green
pnpm dev --port $port --strictPort --open
