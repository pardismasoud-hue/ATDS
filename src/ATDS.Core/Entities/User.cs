using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ATDS.Core.Entities;

public class User : BaseEntity
{
    [Required]
    [MaxLength(100)]
    public string Username { get; set; } = string.Empty;
    
    [Required]
    [MaxLength(255)]
    public string PasswordHash { get; set; } = string.Empty;
    
    [Required]
    [MaxLength(100)]
    public string Email { get; set; } = string.Empty;
    
    [MaxLength(100)]
    public string? FirstName { get; set; }
    
    [MaxLength(100)]
    public string? LastName { get; set; }
    
    [MaxLength(20)]
    public string Role { get; set; } = "Viewer"; // Admin, HR, Manager, StoreManager, Viewer, Custom
    
    [MaxLength(1000)]
    public string? Permissions { get; set; } // JSON string for custom permissions
    
    public int? StoreId { get; set; } // null means access to all stores
    
    public bool IsActive { get; set; } = true;
    
    public DateTime? LastLoginAt { get; set; }
    
    public string? RefreshToken { get; set; }
    
    public DateTime? RefreshTokenExpiryTime { get; set; }
    
    // Navigation properties
    [ForeignKey(nameof(StoreId))]
    public virtual Store? Store { get; set; }
    
    public virtual ICollection<AuditLog> AuditLogs { get; set; } = new List<AuditLog>();
}

public enum UserRole
{
    Admin,
    HR,
    Manager,
    StoreManager,
    Viewer,
    Custom
}
