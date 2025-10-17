using ATDS.Core.DTOs;
using ATDS.Core.Interfaces;

namespace ATDS.Infrastructure.Services;

public class ReportService : IReportService
{
    private readonly IAttendanceRepository _attendanceRepository;
    private readonly IEmployeeRepository _employeeRepository;
    private readonly ILeaveRepository _leaveRepository;
    private readonly IPayrollRepository _payrollRepository;

    public ReportService(
        IAttendanceRepository attendanceRepository,
        IEmployeeRepository employeeRepository,
        ILeaveRepository leaveRepository,
        IPayrollRepository payrollRepository)
    {
        _attendanceRepository = attendanceRepository;
        _employeeRepository = employeeRepository;
        _leaveRepository = leaveRepository;
        _payrollRepository = payrollRepository;
    }

    public async Task<byte[]> GenerateAttendanceReportAsync(ReportFilterDto filter, string format = "pdf")
    {
        // This is a simplified implementation
        // In a real application, you would use libraries like iTextSharp for PDF or EPPlus for Excel
        
        var records = await _attendanceRepository.GetByDateRangeAsync(
            filter.StartDate ?? DateTime.Today.AddDays(-30),
            filter.EndDate ?? DateTime.Today);

        if (filter.EmployeeId.HasValue)
        {
            records = records.Where(r => r.EmployeeId == filter.EmployeeId.Value);
        }

        if (filter.StoreId.HasValue)
        {
            records = records.Where(r => r.Employee.StoreId == filter.StoreId.Value);
        }

        // For now, return a simple CSV format
        var csvContent = "Employee Code,Employee Name,Date,Time,Type,Source\n";
        foreach (var record in records)
        {
            csvContent += $"{record.Employee.EmployeeCode},{record.Employee.FirstName} {record.Employee.LastName}," +
                         $"{record.Timestamp:yyyy-MM-dd},{record.Timestamp:HH:mm},{record.Type},{record.Source}\n";
        }

        return System.Text.Encoding.UTF8.GetBytes(csvContent);
    }

    public async Task<byte[]> GeneratePayrollReportAsync(ReportFilterDto filter, string format = "pdf")
    {
        var cycles = await _payrollRepository.GetByDateRangeAsync(
            filter.StartDate ?? DateTime.Today.AddDays(-30),
            filter.EndDate ?? DateTime.Today);

        if (filter.EmployeeId.HasValue)
        {
            cycles = cycles.Where(c => c.EmployeeId == filter.EmployeeId.Value);
        }

        if (filter.StoreId.HasValue)
        {
            cycles = cycles.Where(c => c.Employee.StoreId == filter.StoreId.Value);
        }

        var csvContent = "Employee Code,Employee Name,Cycle Start,Cycle End,Base Salary,Total Earnings,Net Pay,Status\n";
        foreach (var cycle in cycles)
        {
            csvContent += $"{cycle.Employee.EmployeeCode},{cycle.Employee.FirstName} {cycle.Employee.LastName}," +
                         $"{cycle.CycleStartDate:yyyy-MM-dd},{cycle.CycleEndDate:yyyy-MM-dd}," +
                         $"{cycle.BaseSalary},{cycle.TotalEarnings},{cycle.NetPay},{cycle.Status}\n";
        }

        return System.Text.Encoding.UTF8.GetBytes(csvContent);
    }

    public async Task<byte[]> GenerateEmployeeReportAsync(ReportFilterDto filter, string format = "pdf")
    {
        var employees = await _employeeRepository.GetAllAsync();

        if (filter.StoreId.HasValue)
        {
            employees = employees.Where(e => e.StoreId == filter.StoreId.Value);
        }

        if (!string.IsNullOrEmpty(filter.EmployeeName))
        {
            employees = employees.Where(e => 
                e.FirstName.Contains(filter.EmployeeName, StringComparison.OrdinalIgnoreCase) ||
                e.LastName.Contains(filter.EmployeeName, StringComparison.OrdinalIgnoreCase));
        }

        var csvContent = "Employee Code,First Name,Last Name,SSN,Hire Date,Store,Base Salary,Status\n";
        foreach (var employee in employees)
        {
            csvContent += $"{employee.EmployeeCode},{employee.FirstName},{employee.LastName}," +
                         $"{employee.Ssn ?? ""},{employee.HireDate:yyyy-MM-dd},{employee.Store.Name}," +
                         $"{employee.BaseSalary},{(employee.IsActive ? "Active" : "Inactive")}\n";
        }

        return System.Text.Encoding.UTF8.GetBytes(csvContent);
    }

    public async Task<byte[]> GenerateLeaveReportAsync(ReportFilterDto filter, string format = "pdf")
    {
        var leaves = await _leaveRepository.GetByStatusAsync("Approved");

        if (filter.StartDate.HasValue && filter.EndDate.HasValue)
        {
            leaves = leaves.Where(l => l.StartDateTime >= filter.StartDate.Value && 
                                      l.EndDateTime <= filter.EndDate.Value);
        }

        if (filter.EmployeeId.HasValue)
        {
            leaves = leaves.Where(l => l.EmployeeId == filter.EmployeeId.Value);
        }

        if (filter.StoreId.HasValue)
        {
            leaves = leaves.Where(l => l.Employee.StoreId == filter.StoreId.Value);
        }

        var csvContent = "Employee Code,Employee Name,Leave Type,Start Date,End Date,Duration (Hours),Status\n";
        foreach (var leave in leaves)
        {
            var duration = (decimal)(leave.EndDateTime - leave.StartDateTime).TotalHours;
            csvContent += $"{leave.Employee.EmployeeCode},{leave.Employee.FirstName} {leave.Employee.LastName}," +
                         $"{leave.Type},{leave.StartDateTime:yyyy-MM-dd HH:mm},{leave.EndDateTime:yyyy-MM-dd HH:mm}," +
                         $"{duration:F2},{leave.Status}\n";
        }

        return System.Text.Encoding.UTF8.GetBytes(csvContent);
    }
}
