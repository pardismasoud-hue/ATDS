using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ATDS.Core.Entities;

public class PayrollCycle : BaseEntity
{
    [Required]
    public int EmployeeId { get; set; }
    
    [Required]
    public DateTime CycleStartDate { get; set; }
    
    [Required]
    public DateTime CycleEndDate { get; set; }
    
    [Required]
    public DateTime ScheduledPayDate { get; set; }
    
    public DateTime? ActualPayDate { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal BaseSalary { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal TransportationAllowance { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal LunchAllowance { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal ChildAllowance { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal BonusAmount { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal OtherAllowances { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal TotalEarnings { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal TotalDeductions { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal NetPay { get; set; }
    
    public decimal WorkedHours { get; set; }
    
    public decimal LeaveHours { get; set; }
    
    public decimal OvertimeHours { get; set; }
    
    [MaxLength(20)]
    public string Status { get; set; } = "Pending"; // Pending, Processed, Paid
    
    public bool IsPaymentDelayed { get; set; } = false;
    
    [MaxLength(500)]
    public string? DelayReason { get; set; }
    
    // Navigation properties
    [ForeignKey(nameof(EmployeeId))]
    public virtual Employee Employee { get; set; } = null!;
}

public enum PayrollStatus
{
    Pending,
    Processed,
    Paid
}
