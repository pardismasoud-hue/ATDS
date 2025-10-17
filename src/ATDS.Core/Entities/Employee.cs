using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ATDS.Core.Entities;

public class Employee : BaseEntity
{
    [Required]
    [MaxLength(50)]
    public string EmployeeCode { get; set; } = string.Empty;
    
    [Required]
    [MaxLength(100)]
    public string FirstName { get; set; } = string.Empty;
    
    [Required]
    [MaxLength(100)]
    public string LastName { get; set; } = string.Empty;
    
    [MaxLength(50)]
    public string? Ssn { get; set; }
    
    [Required]
    public DateTime HireDate { get; set; }
    
    [Required]
    public int StoreId { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal BaseSalary { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal TransportationAllowance { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal LunchAllowance { get; set; }
    
    [Column(TypeName = "decimal(18,2)")]
    public decimal ChildAllowance { get; set; }
    
    [Column(TypeName = "decimal(5,2)")]
    public decimal BonusPercent { get; set; }
    
    [Column(TypeName = "decimal(5,2)")]
    public decimal OtherPercent { get; set; }
    
    public bool IsActive { get; set; } = true;
    
    // Navigation properties
    [ForeignKey(nameof(StoreId))]
    public virtual Store Store { get; set; } = null!;
    
    public virtual ICollection<AttendanceRecord> AttendanceRecords { get; set; } = new List<AttendanceRecord>();
    public virtual ICollection<LeavePermit> LeavePermits { get; set; } = new List<LeavePermit>();
    public virtual ICollection<PayrollCycle> PayrollCycles { get; set; } = new List<PayrollCycle>();
}
