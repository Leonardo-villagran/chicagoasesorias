$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) {
    Write-Error 'No se encontro pnpm en el sistema. Instalalo con: npm install -g pnpm'
    exit 1
}

$terminalPath = $null
$terminalCmd = Get-Command wt.exe -ErrorAction SilentlyContinue
if ($terminalCmd) {
    $terminalPath = $terminalCmd.Source
}

if (-not $terminalPath) {
    try {
        $package = Get-AppxPackage -Name Microsoft.WindowsTerminal -ErrorAction Stop | Select-Object -First 1
        if ($package) {
            $candidate = Join-Path $package.InstallLocation 'wt.exe'
            if (Test-Path -LiteralPath $candidate) {
                $terminalPath = $candidate
            }
        }
    } catch {
        # Fallback abajo si no se puede consultar Appx
    }
}

if (-not $terminalPath) {
    $aliasCandidate = Join-Path $env:LocalAppData 'Microsoft\WindowsApps\wt.exe'
    if (Test-Path -LiteralPath $aliasCandidate) {
        $terminalPath = $aliasCandidate
    }
}

$innerCommand = "Set-Location -LiteralPath '$($root.Replace("'", "''"))'; if (-not (Test-Path 'node_modules')) { Write-Host 'Instalando dependencias con pnpm...' -ForegroundColor Cyan; pnpm install; if (`$LASTEXITCODE -ne 0) { exit `$LASTEXITCODE } }; Write-Host 'Iniciando servidor en http://localhost:3023 ...' -ForegroundColor Green; pnpm dev --port 3023 --open"

if ($terminalPath) {
    & $terminalPath -w -1 new-tab --title 'Chicago y Macfarlane - Dev' -d $root powershell.exe -NoProfile -NoExit -ExecutionPolicy Bypass -Command $innerCommand
    if ($LASTEXITCODE -ne 0) {
        Write-Error 'No se pudo abrir Windows Terminal.'
        exit 1
    }
} else {
    Start-Process -FilePath 'powershell.exe' -WorkingDirectory $root -ArgumentList @('-NoProfile', '-NoExit', '-ExecutionPolicy', 'Bypass', '-Command', $innerCommand)
}
