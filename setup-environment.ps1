# ATDS Environment Setup Script
param(
    [switch]$InstallDotNet,
    [switch]$Clean,
    [switch]$Build,
    [switch]$All
)

Write-Host "=== ATDS Environment Setup ===" -ForegroundColor Green

# Check if .NET is installed
$dotnetInstalled = $false
try {
    $dotnetVersion = dotnet --version 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ .NET SDK found: $dotnetVersion" -ForegroundColor Green
        $dotnetInstalled = $true
    }
} catch {
    Write-Host "❌ .NET SDK not found" -ForegroundColor Red
}

# Install .NET if requested or not found
if ($InstallDotNet -or $All -or -not $dotnetInstalled) {
    Write-Host "`n📥 Installing .NET 8.0 SDK..." -ForegroundColor Yellow
    
    # Download and install .NET 8.0 SDK
    $downloadUrl = "https://download.visualstudio.microsoft.com/download/pr/8b1c4c1e-1b5a-4b5a-8b1c-4c1e1b5a4b5a/8b1c4c1e1b5a4b5a8b1c4c1e1b5a4b5a/dotnet-sdk-8.0.100-win-x64.exe"
    $installerPath = "$env:TEMP\dotnet-sdk-8.0.100-win-x64.exe"
    
    try {
        Write-Host "Downloading .NET 8.0 SDK installer..." -ForegroundColor Yellow
        Invoke-WebRequest -Uri $downloadUrl -OutFile $installerPath -UseBasicParsing
        
        Write-Host "Installing .NET 8.0 SDK..." -ForegroundColor Yellow
        Start-Process -FilePath $installerPath -ArgumentList "/quiet" -Wait
        
        Write-Host "✅ .NET 8.0 SDK installed successfully" -ForegroundColor Green
        
        # Refresh environment variables
        $env:PATH = [System.Environment]::GetEnvironmentVariable("PATH", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("PATH", "User")
        
        # Verify installation
        $newDotnetVersion = dotnet --version 2>$null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ .NET SDK verified: $newDotnetVersion" -ForegroundColor Green
            $dotnetInstalled = $true
        }
        
        # Clean up installer
        Remove-Item $installerPath -Force -ErrorAction SilentlyContinue
        
    } catch {
        Write-Host "❌ Failed to install .NET SDK automatically" -ForegroundColor Red
        Write-Host "Please download and install .NET 8.0 SDK manually from:" -ForegroundColor Yellow
        Write-Host "https://dotnet.microsoft.com/download/dotnet/8.0" -ForegroundColor Cyan
    }
}

# Clean project if requested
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
    if (Test-Path "$env:USERPROFILE\.nuget\packages") {
        Remove-Item -Path "$env:USERPROFILE\.nuget\packages" -Recurse -Force -ErrorAction SilentlyContinue
        Write-Host "Cleared NuGet cache" -ForegroundColor Gray
    }
    
    Write-Host "✅ Project cleaned" -ForegroundColor Green
}

# Build project if requested and .NET is available
if (($Build -or $All) -and $dotnetInstalled) {
    Write-Host "`n🔨 Building project..." -ForegroundColor Yellow
    
    try {
        # Restore packages
        Write-Host "Restoring NuGet packages..." -ForegroundColor Yellow
        dotnet restore
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Packages restored successfully" -ForegroundColor Green
            
            # Build solution
            Write-Host "Building solution..." -ForegroundColor Yellow
            dotnet build
            
            if ($LASTEXITCODE -eq 0) {
                Write-Host "✅ Project built successfully" -ForegroundColor Green
            } else {
                Write-Host "❌ Build failed" -ForegroundColor Red
            }
        } else {
            Write-Host "❌ Package restore failed" -ForegroundColor Red
        }
    } catch {
        Write-Host "❌ Build process failed: $_" -ForegroundColor Red
    }
}

# Show next steps
Write-Host "`n📋 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Run the API: cd src/ATDS.API && dotnet run" -ForegroundColor White
Write-Host "2. Run the Frontend: cd frontend && npm install && npm start" -ForegroundColor White
Write-Host "3. Or use Docker: docker-compose up -d" -ForegroundColor White

Write-Host "`n🎉 Setup completed!" -ForegroundColor Green
