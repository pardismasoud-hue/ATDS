using System.ComponentModel.DataAnnotations;

namespace ATDS.Core.Entities;

public class Shift : BaseEntity
{
    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;
    
    [Required]
    public TimeSpan StartTime { get; set; }
    
    [Required]
    public TimeSpan EndTime { get; set; }
    
    [MaxLength(20)]
    public string WorkDays { get; set; } = "1,2,3,4,5"; // Monday to Friday (1=Monday, 7=Sunday)
    
    public int GracePeriodInMinutes { get; set; } = 15;
    
    public int AllowedLateInMinutes { get; set; } = 30;
    
    public bool IsActive { get; set; } = true;
    
    // Navigation properties
    public virtual ICollection<EmployeeShift> EmployeeShifts { get; set; } = new List<EmployeeShift>();
}

public class EmployeeShift : BaseEntity
{
    [Required]
    public int EmployeeId { get; set; }
    
    [Required]
    public int ShiftId { get; set; }
    
    [Required]
    public DateTime StartDate { get; set; }
    
    public DateTime? EndDate { get; set; }
    
    public bool IsActive { get; set; } = true;
    
    // Navigation properties
    public virtual Employee Employee { get; set; } = null!;
    public virtual Shift Shift { get; set; } = null!;
}
