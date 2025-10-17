using ATDS.Core.DTOs;
using ATDS.Core.Entities;
using ATDS.Core.Interfaces;

namespace ATDS.Infrastructure.Services;

public class PayrollService : IPayrollService
{
    private readonly IPayrollRepository _payrollRepository;
    private readonly IEmployeeRepository _employeeRepository;
    private readonly IAttendanceRepository _attendanceRepository;
    private readonly ILeaveRepository _leaveRepository;

    public PayrollService(
        IPayrollRepository payrollRepository,
        IEmployeeRepository employeeRepository,
        IAttendanceRepository attendanceRepository,
        ILeaveRepository leaveRepository)
    {
        _payrollRepository = payrollRepository;
        _employeeRepository = employeeRepository;
        _attendanceRepository = attendanceRepository;
        _leaveRepository = leaveRepository;
    }

    public async Task<PayrollCycleDto> CalculatePayrollAsync(int employeeId, DateTime startDate, DateTime endDate)
    {
        var employee = await _employeeRepository.GetByIdAsync(employeeId);
        if (employee == null)
        {
            throw new ArgumentException("Employee not found");
        }

        var calculation = await CalculatePayrollDetailsAsync(employeeId, startDate, endDate);
        
        return new PayrollCycleDto
        {
            EmployeeId = employeeId,
            EmployeeName = $"{employee.FirstName} {employee.LastName}",
            CycleStartDate = startDate,
            CycleEndDate = endDate,
            ScheduledPayDate = await CalculateNextPayDateAsync(employeeId, endDate),
            BaseSalary = calculation.BaseSalary,
            TransportationAllowance = calculation.TransportationAllowance,
            LunchAllowance = calculation.LunchAllowance,
            ChildAllowance = calculation.ChildAllowance,
            BonusAmount = calculation.BonusAmount,
            OtherAllowances = calculation.OtherAllowances,
            TotalEarnings = calculation.TotalEarnings,
            TotalDeductions = calculation.TotalDeductions,
            NetPay = calculation.NetPay,
            WorkedHours = calculation.WorkedHours,
            LeaveHours = calculation.LeaveHours,
            OvertimeHours = calculation.OvertimeHours,
            IsPaymentDelayed = calculation.ShouldDelayPayment,
            DelayReason = calculation.DelayReason,
            Status = "Pending"
        };
    }

    public async Task<PayrollCycleDto> ProcessPayrollAsync(int employeeId, DateTime startDate, DateTime endDate)
    {
        var calculation = await CalculatePayrollAsync(employeeId, startDate, endDate);
        
        var payrollCycle = new PayrollCycle
        {
            EmployeeId = employeeId,
            CycleStartDate = startDate,
            CycleEndDate = endDate,
            ScheduledPayDate = calculation.ScheduledPayDate,
            BaseSalary = calculation.BaseSalary,
            TransportationAllowance = calculation.TransportationAllowance,
            LunchAllowance = calculation.LunchAllowance,
            ChildAllowance = calculation.ChildAllowance,
            BonusAmount = calculation.BonusAmount,
            OtherAllowances = calculation.OtherAllowances,
            TotalEarnings = calculation.TotalEarnings,
            TotalDeductions = calculation.TotalDeductions,
            NetPay = calculation.NetPay,
            WorkedHours = calculation.WorkedHours,
            LeaveHours = calculation.LeaveHours,
            OvertimeHours = calculation.OvertimeHours,
            IsPaymentDelayed = calculation.IsPaymentDelayed,
            DelayReason = calculation.DelayReason,
            Status = "Processed"
        };

        var savedCycle = await _payrollRepository.AddAsync(payrollCycle);
        
        return new PayrollCycleDto
        {
            Id = savedCycle.Id,
            EmployeeId = savedCycle.EmployeeId,
            EmployeeName = calculation.EmployeeName,
            CycleStartDate = savedCycle.CycleStartDate,
            CycleEndDate = savedCycle.CycleEndDate,
            ScheduledPayDate = savedCycle.ScheduledPayDate,
            BaseSalary = savedCycle.BaseSalary,
            TransportationAllowance = savedCycle.TransportationAllowance,
            LunchAllowance = savedCycle.LunchAllowance,
            ChildAllowance = savedCycle.ChildAllowance,
            BonusAmount = savedCycle.BonusAmount,
            OtherAllowances = savedCycle.OtherAllowances,
            TotalEarnings = savedCycle.TotalEarnings,
            TotalDeductions = savedCycle.TotalDeductions,
            NetPay = savedCycle.NetPay,
            WorkedHours = savedCycle.WorkedHours,
            LeaveHours = savedCycle.LeaveHours,
            OvertimeHours = savedCycle.OvertimeHours,
            Status = savedCycle.Status,
            IsPaymentDelayed = savedCycle.IsPaymentDelayed,
            DelayReason = savedCycle.DelayReason,
            CreatedAt = savedCycle.CreatedAt
        };
    }

    public async Task<DateTime> CalculateNextPayDateAsync(int employeeId, DateTime currentPayDate)
    {
        var employee = await _employeeRepository.GetByIdAsync(employeeId);
        if (employee == null)
        {
            throw new ArgumentException("Employee not found");
        }

        // Default: 30 days from current pay date
        var nextPayDate = currentPayDate.AddDays(30);

        // Check if payment should be delayed due to leave
        if (await ShouldDelayPaymentAsync(employeeId, nextPayDate))
        {
            nextPayDate = nextPayDate.AddDays(30); // Delay by another month
        }

        return nextPayDate;
    }

    public async Task<bool> ShouldDelayPaymentAsync(int employeeId, DateTime payDate)
    {
        var employee = await _employeeRepository.GetByIdAsync(employeeId);
        if (employee == null)
        {
            return false;
        }

        // Get leave hours between hire date and pay date
        var leaveHours = await _leaveRepository.GetTotalLeaveHoursAsync(employeeId, employee.HireDate, payDate);
        
        // If leave hours exceed threshold (e.g., 8 hours), delay payment
        return leaveHours >= 8; // This should be configurable
    }

    public async Task<IEnumerable<PayrollCycleDto>> GetPayrollHistoryAsync(int employeeId)
    {
        var cycles = await _payrollRepository.GetByEmployeeIdAsync(employeeId);
        var employee = await _employeeRepository.GetByIdAsync(employeeId);
        
        return cycles.Select(cycle => new PayrollCycleDto
        {
            Id = cycle.Id,
            EmployeeId = cycle.EmployeeId,
            EmployeeName = employee != null ? $"{employee.FirstName} {employee.LastName}" : "",
            CycleStartDate = cycle.CycleStartDate,
            CycleEndDate = cycle.CycleEndDate,
            ScheduledPayDate = cycle.ScheduledPayDate,
            ActualPayDate = cycle.ActualPayDate,
            BaseSalary = cycle.BaseSalary,
            TransportationAllowance = cycle.TransportationAllowance,
            LunchAllowance = cycle.LunchAllowance,
            ChildAllowance = cycle.ChildAllowance,
            BonusAmount = cycle.BonusAmount,
            OtherAllowances = cycle.OtherAllowances,
            TotalEarnings = cycle.TotalEarnings,
            TotalDeductions = cycle.TotalDeductions,
            NetPay = cycle.NetPay,
            WorkedHours = cycle.WorkedHours,
            LeaveHours = cycle.LeaveHours,
            OvertimeHours = cycle.OvertimeHours,
            Status = cycle.Status,
            IsPaymentDelayed = cycle.IsPaymentDelayed,
            DelayReason = cycle.DelayReason,
            CreatedAt = cycle.CreatedAt
        });
    }

    private async Task<PayrollCalculationDto> CalculatePayrollDetailsAsync(int employeeId, DateTime startDate, DateTime endDate)
    {
        var employee = await _employeeRepository.GetByIdAsync(employeeId);
        if (employee == null)
        {
            throw new ArgumentException("Employee not found");
        }

        // Get attendance records
        var attendanceRecords = await _attendanceRepository.GetByEmployeeAndDateRangeAsync(employeeId, startDate, endDate);
        var workedHours = CalculateWorkedHours(attendanceRecords.OrderBy(r => r.Timestamp).ToList());

        // Get leave hours
        var leaveHours = await _leaveRepository.GetTotalLeaveHoursAsync(employeeId, startDate, endDate);

        // Calculate overtime (assuming 8 hours per day is standard)
        var totalDays = (decimal)(endDate - startDate).TotalDays;
        var standardHours = totalDays * 8;
        var overtimeHours = Math.Max(0, workedHours - standardHours);

        // Calculate allowances
        var transportationAllowance = employee.TransportationAllowance;
        var lunchAllowance = employee.LunchAllowance;
        var childAllowance = employee.ChildAllowance;

        // Calculate bonus (percentage of base salary)
        var bonusAmount = employee.BaseSalary * (employee.BonusPercent / 100);

        // Calculate other allowances (percentage of base salary)
        var otherAllowances = employee.BaseSalary * (employee.OtherPercent / 100);

        // Calculate total earnings
        var totalEarnings = employee.BaseSalary + transportationAllowance + lunchAllowance + 
                           childAllowance + bonusAmount + otherAllowances;

        // Calculate deductions (simplified - no deductions for now)
        var totalDeductions = 0m;

        // Calculate net pay
        var netPay = totalEarnings - totalDeductions;

        // Check if payment should be delayed
        var shouldDelayPayment = await ShouldDelayPaymentAsync(employeeId, endDate);
        var delayReason = shouldDelayPayment ? "Excessive leave hours" : null;

        return new PayrollCalculationDto
        {
            EmployeeId = employeeId,
            StartDate = startDate,
            EndDate = endDate,
            BaseSalary = employee.BaseSalary,
            WorkedHours = workedHours,
            LeaveHours = leaveHours,
            OvertimeHours = overtimeHours,
            TransportationAllowance = transportationAllowance,
            LunchAllowance = lunchAllowance,
            ChildAllowance = childAllowance,
            BonusAmount = bonusAmount,
            OtherAllowances = otherAllowances,
            TotalEarnings = totalEarnings,
            TotalDeductions = totalDeductions,
            NetPay = netPay,
            ShouldDelayPayment = shouldDelayPayment,
            DelayReason = delayReason
        };
    }

    private static decimal CalculateWorkedHours(List<AttendanceRecord> records)
    {
        decimal totalHours = 0;

        for (int i = 0; i < records.Count; i += 2)
        {
            if (i + 1 < records.Count)
            {
                var inRecord = records[i];
                var outRecord = records[i + 1];

                if (inRecord.Type == "IN" && outRecord.Type == "OUT")
                {
                    var workedHours = (decimal)(outRecord.Timestamp - inRecord.Timestamp).TotalHours;
                    totalHours += workedHours;
                }
            }
        }

        return totalHours;
    }
}
