using System.ComponentModel.DataAnnotations;

namespace ATDS.Core.Entities;

public class PaymentScheduleRule : BaseEntity
{
    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;
    
    [MaxLength(500)]
    public string? Description { get; set; }
    
    public int PayCycleLengthInDays { get; set; } = 30;
    
    public decimal LeaveThresholdHours { get; set; } = 8; // Hours of leave that trigger payment delay
    
    public int DelayDays { get; set; } = 30; // Days to delay payment when threshold is exceeded
    
    public bool IsActive { get; set; } = true;
    
    public bool IsDefault { get; set; } = false;
}
