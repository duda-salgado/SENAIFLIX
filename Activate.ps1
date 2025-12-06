Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "   SENAI FLIX - INICIALIZADOR AUTOMÁTICO   " -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

# Caminho raiz (onde está o Activate.ps1)
$root = Get-Location

$clientPath = Join-Path $root "client"
$serverPath = Join-Path $root "server"

# -------------------------
# Verificar Node.js
# -------------------------
Write-Host "Verificando Node.js..." -ForegroundColor Yellow

$node = Get-Command node -ErrorAction SilentlyContinue

if (!$node) {
    Write-Host "Node.js não encontrado. Instale antes de continuar." -ForegroundColor Red
    pause
    exit
}

Write-Host "Node.js encontrado!" -ForegroundColor Green
Write-Host ""

# -------------------------
# Criar arquivo .env
# -------------------------
$envFile = Join-Path $serverPath ".env"

if (!(Test-Path $envFile)) {
    Write-Host "Criando arquivo .env..." -ForegroundColor Yellow

    @"
PORT=5000
JWT_SECRET=senai_flix_jwt_secret_2024_altere_em_producao
NODE_ENV=development
"@ | Out-File -Encoding UTF8 -FilePath $envFile

    Write-Host "Arquivo .env criado com sucesso!" -ForegroundColor Green
}
else {
    Write-Host "Arquivo .env já existe." -ForegroundColor Green
}

Write-Host ""

# -------------------------
# Instalar dependências Backend
# -------------------------
if (!(Test-Path (Join-Path $serverPath "node_modules"))) {

    Write-Host "Instalando dependências do BACKEND..." -ForegroundColor Yellow
    Set-Location $serverPath

    npm install

    Write-Host "Dependências do backend instaladas." -ForegroundColor Green
}
else {
    Write-Host "Dependências do backend já existem." -ForegroundColor Green
}

Write-Host ""

# -------------------------
# Instalar dependências Frontend
# -------------------------
if (!(Test-Path (Join-Path $clientPath "node_modules"))) {

    Write-Host "Instalando dependências do FRONTEND..." -ForegroundColor Yellow
    Set-Location $clientPath

    npm install

    Write-Host "Dependências do frontend instaladas." -ForegroundColor Green
}
else {
    Write-Host "Dependências do frontend já existem." -ForegroundColor Green
}

Write-Host ""

# -------------------------
# Iniciar Backend
# -------------------------
Write-Host "Iniciando BACKEND..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit","-Command cd '$serverPath'; npm run dev"

Start-Sleep -Seconds 3

# -------------------------
# Iniciar Frontend
# -------------------------
Write-Host "Iniciando FRONTEND..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit","-Command cd '$clientPath'; npm start"

Write-Host ""
Write-Host "=============================================" -ForegroundColor Green
Write-Host "Sistema iniciado com sucesso!" -ForegroundColor Green
Write-Host "Backend:  http://localhost:5000" -ForegroundColor White
Write-Host "Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "=============================================" -ForegroundColor Green
Write-Host ""
Write-Host "Para encerrar, feche os terminais abertos." -ForegroundColor DarkGray