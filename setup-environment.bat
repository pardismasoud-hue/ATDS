@echo off
echo === ATDS Environment Setup ===

REM Check if .NET is installed
dotnet --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ .NET SDK found
    dotnet --version
    goto :clean
) else (
    echo ❌ .NET SDK not found
    echo.
    echo Please install .NET 8.0 SDK from:
    echo https://dotnet.microsoft.com/download/dotnet/8.0
    echo.
    echo After installation, restart your command prompt and run this script again.
    pause
    exit /b 1
)

:clean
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
if exist "%USERPROFILE%\.nuget\packages" (
    echo Clearing NuGet cache...
    rmdir /s /q "%USERPROFILE%\.nuget\packages"
)

echo ✅ Project cleaned

:build
echo.
echo 🔨 Building project...

echo Restoring NuGet packages...
dotnet restore
if %errorlevel% neq 0 (
    echo ❌ Package restore failed
    pause
    exit /b 1
)

echo ✅ Packages restored successfully

echo Building solution...
dotnet build
if %errorlevel% neq 0 (
    echo ❌ Build failed
    pause
    exit /b 1
)

echo ✅ Project built successfully

:next
echo.
echo 📋 Next Steps:
echo 1. Run the API: cd src\ATDS.API ^&^& dotnet run
echo 2. Run the Frontend: cd frontend ^&^& npm install ^&^& npm start
echo 3. Or use Docker: docker-compose up -d

echo.
echo 🎉 Setup completed!
pause
