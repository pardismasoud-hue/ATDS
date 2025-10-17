@echo off
echo Fixing package version conflicts...

echo Cleaning build artifacts...
for /d /r . %%d in (bin) do @if exist "%%d" rd /s /q "%%d"
for /d /r . %%d in (obj) do @if exist "%%d" rd /s /q "%%d"

echo Clearing NuGet cache...
if exist "%USERPROFILE%\.nuget\packages" rmdir /s /q "%USERPROFILE%\.nuget\packages"

echo Package cleanup completed!
echo Please run 'dotnet restore' to restore packages with correct versions.
pause
