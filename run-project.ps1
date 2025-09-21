Write-Host "=========================================" -ForegroundColor Magenta
Write-Host "🏠 AcreMint - Cardano Real Estate Platform" -ForegroundColor Magenta
Write-Host "=========================================" -ForegroundColor Magenta
Write-Host ""
Write-Host "🔗 Powered by Cardano and MeshJS" -ForegroundColor Cyan
Write-Host "💜 Begin Wallet Compatible" -ForegroundColor Cyan
Write-Host ""

# Check if backend dependencies are installed
if (-not (Test-Path "backend/node_modules")) {
    Write-Host "📦 Installing backend dependencies..." -ForegroundColor Yellow
    Set-Location backend
    npm install
    Set-Location ..
}

# Check if frontend dependencies are installed
if (-not (Test-Path "frontend/node_modules")) {
    Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Yellow
    Set-Location frontend
    npm install
    Set-Location ..
}

# Check if Aiken is available
Write-Host "🔍 Checking Aiken installation..." -ForegroundColor Yellow
try {
    $aikenVersion = aiken --version 2>$null
    if ($aikenVersion) {
        Write-Host "✅ Aiken found: $aikenVersion" -ForegroundColor Green
    }
} catch {
    Write-Host "⚠️  Aiken not found. Install from: https://install.aiken-lang.org" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🚀 Starting AcreMint..." -ForegroundColor Green
Write-Host "🔧 Backend API: http://localhost:5000" -ForegroundColor Cyan
Write-Host "🌐 Frontend App: http://localhost:3000" -ForegroundColor Cyan
Write-Host "💾 MongoDB: mongodb://localhost:27017/acremint" -ForegroundColor Cyan
Write-Host ""
Write-Host "⚡ Press Ctrl+C to stop all services" -ForegroundColor Yellow
Write-Host ""

# Start backend in a new window
Write-Host "🔧 Starting Backend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; Write-Host '🔧 AcreMint Backend Server' -ForegroundColor Green; Write-Host '📡 Cardano Preprod Integration Active' -ForegroundColor Cyan; npm run dev"

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start frontend in a new window
Write-Host "🌐 Starting Frontend Application..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; Write-Host '🌐 AcreMint Frontend' -ForegroundColor Green; Write-Host '💜 Begin Wallet Ready' -ForegroundColor Magenta; npm run dev"

# Wait for services to initialize
Start-Sleep -Seconds 5

# Open browser
Write-Host ""
Write-Host "🌍 Opening AcreMint in your browser..." -ForegroundColor Green
Start-Process "http://localhost:3000"

Write-Host ""
Write-Host "=========================================" -ForegroundColor Green
Write-Host "🏠 AcreMint is running!" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Application URLs:" -ForegroundColor Cyan
Write-Host "  Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "  Backend API: http://localhost:5000" -ForegroundColor White
Write-Host ""
Write-Host "💜 Ready for Begin Wallet connection!" -ForegroundColor Magenta
Write-Host "🔗 Cardano Preprod Testnet Active" -ForegroundColor Cyan
Write-Host ""
Write-Host "⚡ Services will run until manually stopped" -ForegroundColor Yellow
Write-Host "  Backend API: http://localhost:5000" -ForegroundColor White
Write-Host "  API Health: http://localhost:5000/health" -ForegroundColor White
Write-Host ""
Write-Host "To stop the application, close the terminal windows" -ForegroundColor Yellow
