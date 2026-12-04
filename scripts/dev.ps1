$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$runner = Join-Path $PSScriptRoot 'dev-run.ps1'

if (-not (Test-Path -LiteralPath $runner)) {
    Write-Error "No se encontro $runner"
    exit 1
}

$terminalPath = $null
$terminalCmd = Get-Command wt.exe -ErrorAction SilentlyContinue
if ($terminalCmd) {
    $terminalPath = $terminalCmd.Source
}

if (-not $terminalPath) {
    $aliasCandidate = Join-Path $env:LocalAppData 'Microsoft\WindowsApps\wt.exe'
    if (Test-Path -LiteralPath $aliasCandidate) {
        $terminalPath = $aliasCandidate
    }
}

if (-not $terminalPath) {
    Write-Error 'No se encontro Windows Terminal (wt.exe). Instalalo o habilita su alias de ejecucion.'
    exit 1
}

& $terminalPath -w -1 new-tab --title 'Chicago y Macfarlane - Dev' -d $root powershell.exe -NoProfile -NoExit -ExecutionPolicy Bypass -File $runner
if ($LASTEXITCODE -ne 0) {
    Write-Error 'No se pudo abrir Windows Terminal.'
    exit 1
}
