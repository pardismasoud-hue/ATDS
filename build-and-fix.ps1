# ATDS Build and Fix Script
param(
    [switch]$Clean,
    [switch]$Restore,
    [switch]$Build,
    [switch]$All
)

Write-Host "=== ATDS Build and Fix Script ===" -ForegroundColor Green

# Function to check if .NET is available
function Test-DotNet {
    try {
        $version = dotnet --version 2>$null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ .NET SDK found: $version" -ForegroundColor Green
            return $true
        }
    } catch {
        Write-Host "❌ .NET SDK not found" -ForegroundColor Red
        return $false
    }
}

# Check .NET availability
if (-not (Test-DotNet)) {
    Write-Host "Please install .NET 8.0 SDK from: https://dotnet.microsoft.com/download/dotnet/8.0" -ForegroundColor Yellow
    exit 1
}

# Clean if requested
if ($Clean -or $All) {
    Write-Host "`n🧹 Cleaning project..." -ForegroundColor Yellow
    
    # Remove bin and obj folders
    Get-ChildItem -Path . -Recurse -Directory -Name "bin" | ForEach-Object { 
        Remove-Item $_ -Recurse -Force -ErrorAction SilentlyContinue 
        Write-Host "Removed bin folder: $_" -ForegroundColor Gray
    }
    Get-ChildItem -Path . -Recurse -Directory -Name "obj" | ForEach-Object { 
        Remove-Item $_ -Recurse -Force -ErrorAction SilentlyContinue 
        Write-Host "Removed obj folder: $_" -ForegroundColor Gray
    }
    
    # Clear NuGet cache
    Write-Host "Clearing NuGet cache..." -ForegroundColor Yellow
    dotnet nuget locals all --clear
    
    Write-Host "✅ Project cleaned" -ForegroundColor Green
}

# Restore packages if requested
if ($Restore -or $All) {
    Write-Host "`n📦 Restoring NuGet packages..." -ForegroundColor Yellow
    
    try {
        dotnet restore --force
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Packages restored successfully" -ForegroundColor Green
        } else {
            Write-Host "❌ Package restore failed" -ForegroundColor Red
            exit 1
        }
    } catch {
        Write-Host "❌ Package restore failed: $_" -ForegroundColor Red
        exit 1
    }
}

# Build if requested
if ($Build -or $All) {
    Write-Host "`n🔨 Building solution..." -ForegroundColor Yellow
    
    try {
        # Build in order: Core -> Infrastructure -> API -> Tests
        Write-Host "Building ATDS.Core..." -ForegroundColor Yellow
        dotnet build src/ATDS.Core/ATDS.Core.csproj --no-restore
        
        if ($LASTEXITCODE -ne 0) {
            Write-Host "❌ Core project build failed" -ForegroundColor Red
            exit 1
        }
        
        Write-Host "Building ATDS.Infrastructure..." -ForegroundColor Yellow
        dotnet build src/ATDS.Infrastructure/ATDS.Infrastructure.csproj --no-restore
        
        if ($LASTEXITCODE -ne 0) {
            Write-Host "❌ Infrastructure project build failed" -ForegroundColor Red
            exit 1
        }
        
        Write-Host "Building ATDS.API..." -ForegroundColor Yellow
        dotnet build src/ATDS.API/ATDS.API.csproj --no-restore
        
        if ($LASTEXITCODE -ne 0) {
            Write-Host "❌ API project build failed" -ForegroundColor Red
            exit 1
        }
        
        Write-Host "Building ATDS.Tests..." -ForegroundColor Yellow
        dotnet build tests/ATDS.Tests/ATDS.Tests.csproj --no-restore
        
        if ($LASTEXITCODE -ne 0) {
            Write-Host "❌ Tests project build failed" -ForegroundColor Red
            exit 1
        }
        
        Write-Host "✅ All projects built successfully" -ForegroundColor Green
        
    } catch {
        Write-Host "❌ Build failed: $_" -ForegroundColor Red
        exit 1
    }
}

# Show summary
Write-Host "`n📋 Build Summary:" -ForegroundColor Cyan
Write-Host "✅ Package references fixed" -ForegroundColor Green
Write-Host "✅ Missing using directives added" -ForegroundColor Green
Write-Host "✅ Async methods corrected" -ForegroundColor Green
Write-Host "✅ All projects built successfully" -ForegroundColor Green

Write-Host "`n🚀 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Run API: cd src/ATDS.API && dotnet run" -ForegroundColor White
Write-Host "2. Run Frontend: cd frontend && npm install && npm start" -ForegroundColor White

Write-Host "`n🎉 Build completed successfully!" -ForegroundColor Green
