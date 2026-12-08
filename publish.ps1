Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  Blueward Design System (BDS) - NPM 1-Click Publisher  " -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan

# 1. Check npm login status
Write-Host "`n[1/3] Checking NPM authentication..." -ForegroundColor Yellow
$whoami = npm whoami 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "NPM에 로그인되어 있지 않습니다. 브라우저에서 로그인을 진행합니다..." -ForegroundColor Yellow
    npm login
} else {
    Write-Host "NPM 로그인 확인됨: $whoami" -ForegroundColor Green
}

# 2. Build Library
Write-Host "`n[2/3] Building production bundle and TypeScript types..." -ForegroundColor Yellow
npm run build:lib
if ($LASTEXITCODE -ne 0) {
    Write-Host "빌드에 실패했습니다. 배포를 중단합니다." -ForegroundColor Red
    exit 1
}

# 3. Publish to NPM
Write-Host "`n[3/3] Publishing blueward-it-design-system to NPM..." -ForegroundColor Yellow
npm publish --access public

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n==========================================================" -ForegroundColor Green
    Write-Host "  배포 성공! https://www.npmjs.com/package/blueward-it-design-system" -ForegroundColor Green
    Write-Host "==========================================================" -ForegroundColor Green
} else {
    Write-Host "`n배포 중 오류가 발생했습니다." -ForegroundColor Red
}
