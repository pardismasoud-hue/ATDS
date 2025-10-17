using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ATDS.Core.Entities;

public class LeavePermit : BaseEntity
{
    [Required]
    public int EmployeeId { get; set; }
    
    [Required]
    [MaxLength(20)]
    public string Type { get; set; } = string.Empty; // Daily, Hourly, MissionDaily, MissionHourly, SickNoPermit
    
    [Required]
    public DateTime StartDateTime { get; set; }
    
    [Required]
    public DateTime EndDateTime { get; set; }
    
    [MaxLength(500)]
    public string? Description { get; set; }
    
    [MaxLength(20)]
    public string Status { get; set; } = "Pending"; // Pending, Approved, Rejected
    
    public int? ApprovedBy { get; set; }
    
    public DateTime? ApprovedAt { get; set; }
    
    [MaxLength(500)]
    public string? ApprovalNote { get; set; }
    
    // Navigation properties
    [ForeignKey(nameof(EmployeeId))]
    public virtual Employee Employee { get; set; } = null!;
}

public enum LeaveType
{
    Daily,
    Hourly,
    MissionDaily,
    MissionHourly,
    SickNoPermit
}

public enum LeaveStatus
{
    Pending,
    Approved,
    Rejected
}
