# راهنمای عیب‌یابی ATDS

## خطاهای رایج و راه‌حل‌ها

### ❌ خطای "dotnet command not found"
```
The term 'dotnet' is not recognized as the name of a cmdlet, function, script file, or operable program.
```

**راه‌حل:**
1. **نصب .NET 8.0 SDK:**
   - دانلود از: https://dotnet.microsoft.com/download/dotnet/8.0
   - نصب و راه‌اندازی مجدد Command Prompt/PowerShell

2. **بررسی PATH:**
   ```bash
   # Windows
   echo $env:PATH
   
   # باید شامل مسیر .NET باشد، معمولاً:
   # C:\Program Files\dotnet\
   ```

3. **راه‌اندازی خودکار:**
   ```bash
   .\setup-environment.ps1 -InstallDotNet
   ```

### ❌ خطای "Metadata file could not be found"
```
Metadata file 'ATDS.Infrastructure.dll' could not be found
Reference assembly could not be found. This is typically caused by build errors in referenced projects.
```

**راه‌حل:**
1. **پاک‌سازی کامل:**
   ```bash
   .\setup-environment.bat
   # یا
   .\fix-packages.bat
   ```

2. **بازسازی پروژه:**
   ```bash
   dotnet clean
   dotnet restore
   dotnet build
   ```

3. **بررسی ترتیب Build:**
   - ابتدا ATDS.Core
   - سپس ATDS.Infrastructure  
   - در نهایت ATDS.API

### ❌ خطای "IConfiguration could not be found"
```
The type or namespace name 'IConfiguration' could not be found
```

**راه‌حل:**
1. **اضافه کردن using directive:**
   ```csharp
   using Microsoft.Extensions.Configuration;
   ```

2. **بررسی Package References:**
   ```xml
   <PackageReference Include="Microsoft.Extensions.Configuration" Version="8.0.0" />
   ```

3. **Restore packages:**
   ```bash
   dotnet restore
   ```

### ❌ خطای "BCrypt could not be found"
```
The type or namespace name 'BCrypt' could not be found
```

**راه‌حل:**
1. **اضافه کردن Package Reference:**
   ```xml
   <PackageReference Include="BCrypt.Net-Next" Version="4.0.3" />
   ```

2. **اضافه کردن using directive:**
   ```csharp
   using BCrypt.Net;
   ```

### ❌ خطای "Async method lacks await"
```
This async method lacks 'await' operators and will run synchronously
```

**راه‌حل:**
1. **حذف async و استفاده از Task.FromResult:**
   ```csharp
   // قبل
   public async Task<string> GenerateTokenAsync() {
       return "token";
   }
   
   // بعد
   public Task<string> GenerateTokenAsync() {
       return Task.FromResult("token");
   }
   ```

### ❌ خطای "SecurityAlgorithms could not be found"
```
The name 'SecurityAlgorithms' does not exist in the current context
```

**راه‌حل:**
1. **بررسی Package References:**
   ```xml
   <PackageReference Include="System.IdentityModel.Tokens.Jwt" Version="7.1.2" />
   <PackageReference Include="Microsoft.AspNetCore.Authentication.JwtBearer" Version="8.0.0" />
   ```

2. **Restore packages:**
   ```bash
   dotnet restore
   ```

### ❌ خطای "Package downgrade detected"
```
Warning As Error: Detected package downgrade
```

**راه‌حل:**
1. **به‌روزرسانی Package ها:**
   - `System.IdentityModel.Tokens.Jwt`: 7.1.2
   - `Microsoft.AspNetCore.Cors`: 2.3.0
   - `FluentValidation.AspNetCore`: 11.3.1

2. **پاک‌سازی NuGet cache:**
   ```bash
   dotnet nuget locals all --clear
   ```

### ❌ خطای "Security vulnerability"
```
Package has a known moderate severity vulnerability
```

**راه‌حل:**
- پکیج‌ها به آخرین نسخه‌های امن به‌روزرسانی شده‌اند
- اجرای `dotnet restore` برای اعمال تغییرات

## راه‌حل خودکار (توصیه می‌شود)

### اسکریپت Build و Fix
```bash
# Windows Command Prompt
build-and-fix.bat

# Windows PowerShell
.\build-and-fix.ps1 -All
```

این اسکریپت به طور خودکار:
- ✅ پاک‌سازی کامل پروژه
- ✅ Restore packages
- ✅ Build مرحله‌ای پروژه‌ها
- ✅ بررسی و گزارش نتایج

## مراحل عیب‌یابی سیستماتیک

### 1. بررسی محیط
```bash
# بررسی .NET
dotnet --version

# بررسی Node.js
node --version
npm --version
```

### 2. پاک‌سازی کامل
```bash
# Windows
.\setup-environment.bat

# Linux/Mac
rm -rf */bin */obj
dotnet restore
```

### 3. بازسازی مرحله‌ای
```bash
# 1. Core project
cd src/ATDS.Core
dotnet build

# 2. Infrastructure project  
cd ../ATDS.Infrastructure
dotnet build

# 3. API project
cd ../ATDS.API
dotnet build

# 4. Test project
cd ../../tests/ATDS.Tests
dotnet build
```

### 4. اجرای تست‌ها
```bash
# Backend tests
cd tests/ATDS.Tests
dotnet test

# Frontend tests
cd frontend
npm test
```

## راه‌حل‌های پیشرفته

### مشکل Build Order
اگر پروژه‌ها به ترتیب صحیح build نمی‌شوند:

1. **حذف Dependencies:**
   ```bash
   dotnet clean
   ```

2. **Build دستی:**
   ```bash
   dotnet build src/ATDS.Core/ATDS.Core.csproj
   dotnet build src/ATDS.Infrastructure/ATDS.Infrastructure.csproj
   dotnet build src/ATDS.API/ATDS.API.csproj
   ```

### مشکل NuGet Cache
```bash
# پاک‌سازی کامل cache
dotnet nuget locals all --clear
rm -rf ~/.nuget/packages  # Linux/Mac
rmdir /s /q "%USERPROFILE%\.nuget\packages"  # Windows
```

### مشکل Visual Studio
اگر از Visual Studio استفاده می‌کنید:

1. **Close Solution**
2. **Delete bin/obj folders**
3. **Clear NuGet cache**
4. **Reopen Solution**
5. **Restore NuGet packages**

## درخواست پشتیبانی

اگر مشکلات ادامه داشت:

1. **اطلاعات سیستم:**
   - Windows Version
   - .NET SDK Version
   - Visual Studio Version (اگر استفاده می‌کنید)

2. **خطاهای کامل:**
   - Copy کامل error message
   - Stack trace (اگر موجود است)

3. **مراحل انجام شده:**
   - چه کارهایی انجام داده‌اید
   - نتیجه هر مرحله

---
**نسخه**: 1.0.0  
**تاریخ**: 2024
