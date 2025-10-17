# Fix Package Version Conflicts Script
Write-Host "Fixing package version conflicts..." -ForegroundColor Green

# Remove bin and obj folders
Write-Host "Cleaning build artifacts..." -ForegroundColor Yellow
Get-ChildItem -Path . -Recurse -Directory -Name "bin" | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
Get-ChildItem -Path . -Recurse -Directory -Name "obj" | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue

# Remove NuGet packages cache
Write-Host "Clearing NuGet cache..." -ForegroundColor Yellow
if (Test-Path "$env:USERPROFILE\.nuget\packages") {
    Remove-Item -Path "$env:USERPROFILE\.nuget\packages" -Recurse -Force -ErrorAction SilentlyContinue
}

Write-Host "Package cleanup completed!" -ForegroundColor Green
Write-Host "Please run 'dotnet restore' to restore packages with correct versions." -ForegroundColor Cyan
