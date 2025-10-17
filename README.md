# سیستم ثبت ورود/خروج فروشگاه‌ها (ATDS)

سیستم جامع مدیریت تردد، حقوق و دستمزد و گزارش‌گیری برای فروشگاه‌ها با قابلیت پشتیبانی از چندین شعبه.

## ویژگی‌های اصلی

### 🔐 احراز هویت و مدیریت کاربران
- سیستم احراز هویت JWT
- مدیریت نقش‌ها و دسترسی‌ها
- پشتیبانی از چندین فروشگاه
- لاگ فعالیت‌ها و تاریخچه تغییرات

### ⏰ ثبت ورود/خروج
- ثبت نامحدود ورود/خروج برای هر کارمند
- جستجوی سریع کارمند با تکمیل خودکار
- پشتیبانی از حالت کیوسک
- ثبت دستی برای ادمین‌ها

### 📊 کاردکس و گزارش‌گیری
- نمایش ترددها با فیلتر بر اساس شیفت
- تشخیص تطابق/معایرت‌ها با شیفت تعریف‌شده
- گزارش‌های کامل با قابلیت export (PDF, Excel, CSV)
- گزارش‌های تردد، حقوق، کارمندان و مرخصی

### 💰 مدیریت حقوق و مزایا
- تعریف پارامترهای حقوقی در سطح کارمند
- محاسبه خودکار حقوق بر اساس ساعت کارکرد
- قوانین قابل تنظیم برای تأخیر پرداخت
- مدیریت مرخصی‌ها و ماموریت‌ها

### 🏪 مدیریت چند فروشگاهی
- پشتیبانی از چندین فروشگاه
- محدودیت دسترسی بر اساس فروشگاه
- تنظیم سربرگ فروشگاه

## تکنولوژی‌های استفاده شده

### Backend
- **ASP.NET Core 8.0** - فریمورک اصلی
- **Entity Framework Core** - ORM و مدیریت دیتابیس
- **SQL Server** - دیتابیس اصلی
- **JWT Authentication** - احراز هویت
- **Serilog** - لاگ‌گیری
- **AutoMapper** - نگاشت اشیاء

### Frontend
- **React 18** - فریمورک فرانت‌اند
- **TypeScript** - زبان برنامه‌نویسی
- **Material-UI** - کتابخانه UI
- **Redux Toolkit** - مدیریت state
- **React Router** - مسیریابی
- **Axios** - درخواست‌های HTTP

### DevOps
- **Docker** - کانتینری‌سازی
- **Docker Compose** - اورکستراسیون
- **Nginx** - وب سرور و پروکسی

## نصب و راه‌اندازی

### پیش‌نیازها
- .NET 8.0 SDK
- Node.js 18+
- SQL Server 2019+
- Docker (اختیاری)

### ⚠️ حل مشکلات
اگر با خطاهای Package، Build یا .NET SDK مواجه شدید:

**راه‌حل خودکار (توصیه می‌شود):**
```bash
# Windows Command Prompt
build-and-fix.bat

# Windows PowerShell
.\build-and-fix.ps1 -All

# یا برای نصب .NET SDK
.\setup-environment.bat
```

**راه‌حل دستی:**
```bash
# Windows
.\fix-packages.bat
dotnet restore

# Linux/Mac
rm -rf */bin */obj
dotnet restore
```

**مستندات کامل:**
- [SETUP.md](SETUP.md) - راهنمای راه‌اندازی
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - عیب‌یابی مشکلات

### راه‌اندازی محلی

#### 1. کلون کردن پروژه
```bash
git clone <repository-url>
cd ATDS
```

#### 2. راه‌اندازی Backend
```bash
cd src/ATDS.API
dotnet restore
dotnet run
```

#### 3. راه‌اندازی Frontend
```bash
cd frontend
npm install
npm start
```

### راه‌اندازی با Docker

```bash
docker-compose up -d
```

## دسترسی‌ها

### کاربران پیش‌فرض
- **Admin**: `admin` / `admin123`
- **HR**: `hr` / `hr123`
- **Manager**: `manager` / `manager123`

### API Endpoints

#### احراز هویت
- `POST /api/auth/login` - ورود
- `POST /api/auth/refresh` - تازه‌سازی توکن
- `POST /api/auth/logout` - خروج

#### کارمندان
- `GET /api/employees` - لیست کارمندان
- `POST /api/employees` - افزودن کارمند
- `PUT /api/employees/{id}` - ویرایش کارمند
- `DELETE /api/employees/{id}` - حذف کارمند

#### تردد
- `POST /api/attendance/record` - ثبت تردد
- `GET /api/attendance` - لیست ترددها
- `GET /api/attendance/today` - تردد امروز

#### حقوق
- `POST /api/payroll/calculate` - محاسبه حقوق
- `POST /api/payroll/process` - پردازش حقوق
- `GET /api/payroll/history/{employeeId}` - تاریخچه حقوق

#### گزارش‌ها
- `GET /api/reports/attendance` - گزارش تردد
- `GET /api/reports/payroll` - گزارش حقوق
- `GET /api/reports/employees` - گزارش کارمندان

## ساختار پروژه

```
ATDS/
├── src/
│   ├── ATDS.API/           # API Controller ها
│   ├── ATDS.Core/          # Domain Entities و Interfaces
│   └── ATDS.Infrastructure/ # Data Access و Services
├── frontend/               # React Frontend
├── tests/                  # Unit Tests
├── docker-compose.yml      # Docker Configuration
└── README.md
```

## ویژگی‌های پیشرفته

### قوانین محاسبه پرداخت
سیستم قابلیت تعریف قوانین قابل تنظیم برای تأخیر پرداخت دارد:

- **آستانه مرخصی**: اگر مجموع ساعت مرخصی از حد مشخصی بیشتر باشد
- **روش تأخیر**: انتقال تاریخ پرداخت به مدت مشخص یا تا رسیدن به حد مجاز
- **قابلیت پیکربندی**: تمام پارامترها قابل تنظیم هستند

### پشتیبانی از RTL
- رابط کاربری کاملاً راست‌چین
- پشتیبانی از فونت فارسی
- قابلیت نمایش تاریخ شمسی

### امنیت
- رمزنگاری پسوردها با BCrypt
- حفاظت در برابر CSRF, SQL Injection, XSS
- لاگ کامل فعالیت‌ها
- Soft Delete برای بازیابی داده‌ها

## تست‌ها

```bash
# اجرای تست‌های Backend
cd tests/ATDS.Tests
dotnet test

# اجرای تست‌های Frontend
cd frontend
npm test
```

## مشارکت

1. Fork کنید
2. Branch جدید ایجاد کنید (`git checkout -b feature/amazing-feature`)
3. تغییرات را commit کنید (`git commit -m 'Add amazing feature'`)
4. Branch را push کنید (`git push origin feature/amazing-feature`)
5. Pull Request ایجاد کنید

## لایسنس

این پروژه تحت لایسنس MIT منتشر شده است.

## پشتیبانی

برای گزارش باگ یا درخواست ویژگی جدید، لطفاً issue ایجاد کنید.

---

**نسخه**: 1.0.0  
**تاریخ**: 2024  
**توسعه‌دهنده**: تیم ATDS
