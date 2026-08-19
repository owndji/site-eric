$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host ""
Write-Host "=== Site Eric - demarrage de la demo ===" -ForegroundColor Cyan
Write-Host ""

if (-not (Test-Path ".env")) {
    Write-Host "Aucun fichier .env trouve : copie de .env.example vers .env." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "Pense a renseigner ADMIN_BASIC_USER / ADMIN_BASIC_PASSWORD dans .env si besoin." -ForegroundColor Yellow
}

Write-Host "[1/3] Construction et demarrage du conteneur Docker..." -ForegroundColor Cyan
docker compose up -d --build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Echec du demarrage Docker. Verifie que Docker Desktop est bien lance." -ForegroundColor Red
    exit 1
}

Write-Host "[2/3] Attente que le site reponde sur http://localhost:3000 ..." -ForegroundColor Cyan
$ready = $false
for ($i = 0; $i -lt 30; $i++) {
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:3000" -UseBasicParsing -TimeoutSec 2
        if ($response.StatusCode -eq 200) { $ready = $true; break }
    } catch {}
    Start-Sleep -Seconds 1
}

if (-not $ready) {
    Write-Host "Le site ne repond pas apres 30s. Verifie les logs : docker compose logs -f" -ForegroundColor Red
    exit 1
}

Write-Host "Site accessible en local sur http://localhost:3000" -ForegroundColor Green
Write-Host ""
Write-Host "[3/3] Ouverture du tunnel Cloudflare (lien public temporaire)..." -ForegroundColor Cyan
Write-Host "Laisse cette fenetre ouverte tant que tu veux que le lien fonctionne." -ForegroundColor Yellow
Write-Host "Ferme cette fenetre ou fais Ctrl+C pour tout arreter." -ForegroundColor Yellow
Write-Host ""

try {
    cloudflared tunnel --url http://localhost:3000
} finally {
    Write-Host ""
    Write-Host "Arret du site Docker..." -ForegroundColor Cyan
    docker compose down
    Write-Host "Tout est arrete." -ForegroundColor Green
}
