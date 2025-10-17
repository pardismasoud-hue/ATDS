using System.ComponentModel.DataAnnotations;

namespace ATDS.Core.DTOs;

public class PayrollCycleDto
{
    public int Id { get; set; }
    public int EmployeeId { get; set; }
    public string EmployeeName { get; set; } = string.Empty;
    public DateTime CycleStartDate { get; set; }
    public DateTime CycleEndDate { get; set; }
    public DateTime ScheduledPayDate { get; set; }
    public DateTime? ActualPayDate { get; set; }
    public decimal BaseSalary { get; set; }
    public decimal TransportationAllowance { get; set; }
    public decimal LunchAllowance { get; set; }
    public decimal ChildAllowance { get; set; }
    public decimal BonusAmount { get; set; }
    public decimal OtherAllowances { get; set; }
    public decimal TotalEarnings { get; set; }
    public decimal TotalDeductions { get; set; }
    public decimal NetPay { get; set; }
    public decimal WorkedHours { get; set; }
    public decimal LeaveHours { get; set; }
    public decimal OvertimeHours { get; set; }
    public string Status { get; set; } = string.Empty;
    public bool IsPaymentDelayed { get; set; }
    public string? DelayReason { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class PayrollCalculationDto
{
    public int EmployeeId { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public decimal BaseSalary { get; set; }
    public decimal WorkedHours { get; set; }
    public decimal LeaveHours { get; set; }
    public decimal OvertimeHours { get; set; }
    public decimal TransportationAllowance { get; set; }
    public decimal LunchAllowance { get; set; }
    public decimal ChildAllowance { get; set; }
    public decimal BonusAmount { get; set; }
    public decimal OtherAllowances { get; set; }
    public decimal TotalEarnings { get; set; }
    public decimal TotalDeductions { get; set; }
    public decimal NetPay { get; set; }
    public bool ShouldDelayPayment { get; set; }
    public string? DelayReason { get; set; }
}
