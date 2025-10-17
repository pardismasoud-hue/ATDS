using System.ComponentModel.DataAnnotations;

namespace ATDS.Core.Entities;

public class Store : BaseEntity
{
    [Required]
    [MaxLength(200)]
    public string Name { get; set; } = string.Empty;
    
    [MaxLength(500)]
    public string? Address { get; set; }
    
    [MaxLength(100)]
    public string? Contact { get; set; }
    
    [MaxLength(1000)]
    public string? HeaderInfo { get; set; }
    
    public bool IsActive { get; set; } = true;
    
    // Navigation properties
    public virtual ICollection<Employee> Employees { get; set; } = new List<Employee>();
    public virtual ICollection<User> Users { get; set; } = new List<User>();
}
