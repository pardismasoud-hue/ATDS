using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ATDS.Core.Entities;

public class AttendanceRecord : BaseEntity
{
    [Required]
    public int EmployeeId { get; set; }
    
    [Required]
    public DateTime Timestamp { get; set; }
    
    [Required]
    [MaxLength(10)]
    public string Type { get; set; } = string.Empty; // IN/OUT
    
    [Required]
    [MaxLength(20)]
    public string Source { get; set; } = string.Empty; // manual/kiosk/mobile
    
    [MaxLength(500)]
    public string? Note { get; set; }
    
    public bool IsManualEntry { get; set; } = false;
    
    public int? CreatedBy { get; set; }
    
    // Navigation properties
    [ForeignKey(nameof(EmployeeId))]
    public virtual Employee Employee { get; set; } = null!;
}

public enum AttendanceType
{
    In,
    Out
}

public enum AttendanceSource
{
    Manual,
    Kiosk,
    Mobile
}
