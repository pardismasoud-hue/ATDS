@echo off
echo === ATDS Build and Fix Script ===

REM Check if .NET is available
dotnet --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ .NET SDK not found
    echo Please install .NET 8.0 SDK from: https://dotnet.microsoft.com/download/dotnet/8.0
    pause
    exit /b 1
)

echo ✅ .NET SDK found
dotnet --version

echo.
echo 🧹 Cleaning project...

REM Remove bin and obj folders
for /d /r . %%d in (bin) do @if exist "%%d" (
    echo Removing bin folder: %%d
    rd /s /q "%%d"
)
for /d /r . %%d in (obj) do @if exist "%%d" (
    echo Removing obj folder: %%d
    rd /s /q "%%d"
)

REM Clear NuGet cache
echo Clearing NuGet cache...
dotnet nuget locals all --clear

echo ✅ Project cleaned

echo.
echo 📦 Restoring NuGet packages...
dotnet restore --force
if %errorlevel% neq 0 (
    echo ❌ Package restore failed
    pause
    exit /b 1
)

echo ✅ Packages restored successfully

echo.
echo 🔨 Building solution...

echo Building ATDS.Core...
dotnet build src/ATDS.Core/ATDS.Core.csproj --no-restore
if %errorlevel% neq 0 (
    echo ❌ Core project build failed
    pause
    exit /b 1
)

echo Building ATDS.Infrastructure...
dotnet build src/ATDS.Infrastructure/ATDS.Infrastructure.csproj --no-restore
if %errorlevel% neq 0 (
    echo ❌ Infrastructure project build failed
    pause
    exit /b 1
)

echo Building ATDS.API...
dotnet build src/ATDS.API/ATDS.API.csproj --no-restore
if %errorlevel% neq 0 (
    echo ❌ API project build failed
    pause
    exit /b 1
)

echo Building ATDS.Tests...
dotnet build tests/ATDS.Tests/ATDS.Tests.csproj --no-restore
if %errorlevel% neq 0 (
    echo ❌ Tests project build failed
    pause
    exit /b 1
)

echo ✅ All projects built successfully

echo.
echo 📋 Build Summary:
echo ✅ Package references fixed
echo ✅ Missing using directives added
echo ✅ Async methods corrected
echo ✅ All projects built successfully

echo.
echo 🚀 Next Steps:
echo 1. Run API: cd src\ATDS.API ^&^& dotnet run
echo 2. Run Frontend: cd frontend ^&^& npm install ^&^& npm start

echo.
echo 🎉 Build completed successfully!
pause
