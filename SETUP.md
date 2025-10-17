# راه‌اندازی سیستم ATDS

## حل مشکلات Package و امنیت

### مشکلات شناسایی شده:
1. **Package Downgrade Warnings**: تداخل نسخه‌های مختلف پکیج‌ها
2. **Security Vulnerability**: آسیب‌پذیری در System.IdentityModel.Tokens.Jwt 7.0.3

### راه‌حل‌های اعمال شده:

#### ✅ **به‌روزرسانی پکیج‌ها:**
- `System.IdentityModel.Tokens.Jwt`: 7.0.3 → 7.1.2 (حل آسیب‌پذیری امنیتی)
- `Microsoft.AspNetCore.Cors`: 2.2.0 → 2.3.0 (حل downgrade warning)
- `FluentValidation.AspNetCore`: 11.3.0 → 11.3.1 (حل downgrade warning)

#### ✅ **فایل‌های پیکربندی اضافه شده:**
- `global.json`: تضمین نسخه .NET SDK
- `NuGet.config`: تنظیمات NuGet
- `fix-packages.ps1` و `fix-packages.bat`: اسکریپت‌های پاک‌سازی

## مراحل راه‌اندازی

### 1. پیش‌نیازها
```bash
# نصب .NET 8.0 SDK
# دانلود از: https://dotnet.microsoft.com/download/dotnet/8.0

# نصب Node.js 18+
# دانلود از: https://nodejs.org/
```

### 2. راه‌اندازی خودکار (توصیه می‌شود)
```bash
# Windows PowerShell
.\setup-environment.ps1 -All

# Windows Command Prompt
setup-environment.bat
```

### 3. راه‌اندازی دستی
```bash
# Windows (PowerShell)
.\fix-packages.ps1
dotnet restore

# Windows (Command Prompt)
fix-packages.bat
dotnet restore

# Linux/Mac
rm -rf */bin */obj
dotnet restore
```

### 4. راه‌اندازی Backend
```bash
cd src/ATDS.API
dotnet run
```

### 5. راه‌اندازی Frontend
```bash
cd frontend
npm install
npm start
```

### 6. راه‌اندازی با Docker
```bash
docker-compose up -d
```

## بررسی مشکلات

### اگر هنوز Package Warnings دارید:
1. **پاک‌سازی کامل:**
   ```bash
   dotnet clean
   dotnet restore --force
   ```

2. **بررسی نسخه .NET:**
   ```bash
   dotnet --version
   # باید 8.0.x باشد
   ```

3. **بررسی NuGet:**
   ```bash
   dotnet nuget locals all --clear
   dotnet restore
   ```

### اگر Security Warnings دارید:
- پکیج `System.IdentityModel.Tokens.Jwt` به نسخه 7.1.2 به‌روزرسانی شده
- این نسخه آسیب‌پذیری‌های شناخته شده را برطرف می‌کند

## دسترسی‌ها

### کاربران پیش‌فرض:
- **Admin**: `admin` / `admin123`
- **HR**: `hr` / `hr123`
- **Manager**: `manager` / `manager123`

### URL ها:
- **Frontend**: http://localhost:3000
- **Backend API**: https://localhost:7001
- **Swagger**: https://localhost:7001/swagger

## عیب‌یابی

### خطای "dotnet command not found":
```bash
# Windows: اضافه کردن .NET به PATH
# یا استفاده از Developer Command Prompt

# Linux/Mac:
export PATH=$PATH:/usr/local/share/dotnet
```

### خطای "npm command not found":
```bash
# نصب Node.js از https://nodejs.org/
# یا استفاده از nvm
```

### خطای Database Connection:
```bash
# بررسی SQL Server
# یا تغییر Connection String در appsettings.json
```

## پشتیبانی

اگر مشکلاتی دارید:
1. ابتدا اسکریپت‌های پاک‌سازی را اجرا کنید
2. `dotnet restore` را دوباره اجرا کنید
3. اگر مشکل ادامه داشت، issue ایجاد کنید

---
**نسخه**: 1.0.0  
**تاریخ**: 2024
