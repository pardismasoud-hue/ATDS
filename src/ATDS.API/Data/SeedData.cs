using ATDS.Core.Entities;
using ATDS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using BCrypt.Net;

namespace ATDS.API.Data;

public static class SeedData
{
    public static async Task SeedAsync(AtdsDbContext context)
    {
        // Ensure database is created
        await context.Database.EnsureCreatedAsync();

        // Seed Stores
        if (!await context.Stores.AnyAsync())
        {
            var stores = new List<Store>
            {
                new Store
                {
                    Name = "شعبه مرکزی",
                    Address = "تهران، خیابان ولیعصر، پلاک 123",
                    Contact = "021-12345678",
                    HeaderInfo = "فروشگاه مرکزی - سیستم ATDS",
                    IsActive = true
                },
                new Store
                {
                    Name = "شعبه شمال",
                    Address = "تهران، خیابان شریعتی، پلاک 456",
                    Contact = "021-87654321",
                    HeaderInfo = "فروشگاه شمال - سیستم ATDS",
                    IsActive = true
                },
                new Store
                {
                    Name = "شعبه جنوب",
                    Address = "تهران، خیابان آزادی، پلاک 789",
                    Contact = "021-11223344",
                    HeaderInfo = "فروشگاه جنوب - سیستم ATDS",
                    IsActive = true
                }
            };

            context.Stores.AddRange(stores);
            await context.SaveChangesAsync();
        }

        // Seed Shifts
        if (!await context.Shifts.AnyAsync())
        {
            var shifts = new List<Shift>
            {
                new Shift
                {
                    Name = "شیفت روز",
                    StartTime = new TimeSpan(8, 0, 0),
                    EndTime = new TimeSpan(16, 0, 0),
                    WorkDays = "1,2,3,4,5", // Monday to Friday
                    GracePeriodInMinutes = 15,
                    AllowedLateInMinutes = 30,
                    IsActive = true
                },
                new Shift
                {
                    Name = "شیفت شب",
                    StartTime = new TimeSpan(16, 0, 0),
                    EndTime = new TimeSpan(0, 0, 0),
                    WorkDays = "1,2,3,4,5", // Monday to Friday
                    GracePeriodInMinutes = 15,
                    AllowedLateInMinutes = 30,
                    IsActive = true
                }
            };

            context.Shifts.AddRange(shifts);
            await context.SaveChangesAsync();
        }

        // Seed Users
        if (!await context.Users.AnyAsync())
        {
            var users = new List<User>
            {
                new User
                {
                    Username = "admin",
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"),
                    Email = "admin@atds.com",
                    FirstName = "مدیر",
                    LastName = "سیستم",
                    Role = "Admin",
                    StoreId = 1,
                    IsActive = true
                },
                new User
                {
                    Username = "hr",
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("hr123"),
                    Email = "hr@atds.com",
                    FirstName = "منابع",
                    LastName = "انسانی",
                    Role = "HR",
                    StoreId = 1,
                    IsActive = true
                },
                new User
                {
                    Username = "manager",
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword("manager123"),
                    Email = "manager@atds.com",
                    FirstName = "مدیر",
                    LastName = "فروشگاه",
                    Role = "Manager",
                    StoreId = 1,
                    IsActive = true
                }
            };

            context.Users.AddRange(users);
            await context.SaveChangesAsync();
        }

        // Seed Employees
        if (!await context.Employees.AnyAsync())
        {
            var employees = new List<Employee>
            {
                new Employee
                {
                    EmployeeCode = "EMP001",
                    FirstName = "علی",
                    LastName = "احمدی",
                    Ssn = "1234567890",
                    HireDate = new DateTime(2024, 1, 1),
                    StoreId = 1,
                    BaseSalary = 50000000,
                    TransportationAllowance = 2000000,
                    LunchAllowance = 1500000,
                    ChildAllowance = 1000000,
                    BonusPercent = 5,
                    OtherPercent = 2,
                    IsActive = true
                },
                new Employee
                {
                    EmployeeCode = "EMP002",
                    FirstName = "فاطمه",
                    LastName = "محمدی",
                    Ssn = "0987654321",
                    HireDate = new DateTime(2024, 2, 1),
                    StoreId = 1,
                    BaseSalary = 45000000,
                    TransportationAllowance = 2000000,
                    LunchAllowance = 1500000,
                    ChildAllowance = 0,
                    BonusPercent = 3,
                    OtherPercent = 1,
                    IsActive = true
                },
                new Employee
                {
                    EmployeeCode = "EMP003",
                    FirstName = "حسن",
                    LastName = "رضایی",
                    Ssn = "1122334455",
                    HireDate = new DateTime(2024, 3, 1),
                    StoreId = 2,
                    BaseSalary = 48000000,
                    TransportationAllowance = 2000000,
                    LunchAllowance = 1500000,
                    ChildAllowance = 2000000,
                    BonusPercent = 4,
                    OtherPercent = 2,
                    IsActive = true
                },
                new Employee
                {
                    EmployeeCode = "EMP004",
                    FirstName = "زهرا",
                    LastName = "کریمی",
                    Ssn = "5566778899",
                    HireDate = new DateTime(2024, 4, 1),
                    StoreId = 2,
                    BaseSalary = 42000000,
                    TransportationAllowance = 2000000,
                    LunchAllowance = 1500000,
                    ChildAllowance = 0,
                    BonusPercent = 3,
                    OtherPercent = 1,
                    IsActive = true
                },
                new Employee
                {
                    EmployeeCode = "EMP005",
                    FirstName = "محمد",
                    LastName = "نوری",
                    Ssn = "9988776655",
                    HireDate = new DateTime(2024, 5, 1),
                    StoreId = 3,
                    BaseSalary = 46000000,
                    TransportationAllowance = 2000000,
                    LunchAllowance = 1500000,
                    ChildAllowance = 1500000,
                    BonusPercent = 4,
                    OtherPercent = 2,
                    IsActive = true
                }
            };

            context.Employees.AddRange(employees);
            await context.SaveChangesAsync();
        }

        // Seed Payment Schedule Rules
        if (!await context.PaymentScheduleRules.AnyAsync())
        {
            var rules = new List<PaymentScheduleRule>
            {
                new PaymentScheduleRule
                {
                    Name = "قانون پیش‌فرض",
                    Description = "قانون پیش‌فرض برای محاسبه تاریخ پرداخت",
                    PayCycleLengthInDays = 30,
                    LeaveThresholdHours = 8,
                    DelayDays = 30,
                    IsActive = true,
                    IsDefault = true
                }
            };

            context.PaymentScheduleRules.AddRange(rules);
            await context.SaveChangesAsync();
        }

        // Seed Sample Attendance Records
        if (!await context.AttendanceRecords.AnyAsync())
        {
            var today = DateTime.Today;
            var employees = await context.Employees.Take(3).ToListAsync();
            var attendanceRecords = new List<AttendanceRecord>();

            foreach (var employee in employees)
            {
                // Add some attendance records for the last 7 days
                for (int i = 0; i < 7; i++)
                {
                    var date = today.AddDays(-i);
                    if (date.DayOfWeek != DayOfWeek.Friday && date.DayOfWeek != DayOfWeek.Saturday) // Skip weekends
                    {
                        attendanceRecords.Add(new AttendanceRecord
                        {
                            EmployeeId = employee.Id,
                            Timestamp = date.AddHours(8), // 8 AM
                            Type = "IN",
                            Source = "kiosk",
                            IsManualEntry = false
                        });

                        attendanceRecords.Add(new AttendanceRecord
                        {
                            EmployeeId = employee.Id,
                            Timestamp = date.AddHours(16), // 4 PM
                            Type = "OUT",
                            Source = "kiosk",
                            IsManualEntry = false
                        });
                    }
                }
            }

            context.AttendanceRecords.AddRange(attendanceRecords);
            await context.SaveChangesAsync();
        }
    }
}
