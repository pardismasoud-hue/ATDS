using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ATDS.Core.Entities;

public class AuditLog : BaseEntity
{
    [Required]
    public int UserId { get; set; }
    
    [Required]
    [MaxLength(50)]
    public string Action { get; set; } = string.Empty; // Create, Update, Delete, Login, Logout
    public DateTime Timestamp { get; set; } = DateTime.UtcNow;

    [Required]
    [MaxLength(100)]
    public string EntityType { get; set; } = string.Empty; // Employee, AttendanceRecord, etc.
    
    public int? EntityId { get; set; }
    
    [MaxLength(2000)]
    public string? Changes { get; set; } // JSON string of changes
    
    [MaxLength(500)]
    public string? Description { get; set; }
    
    [MaxLength(45)]
    public string? IpAddress { get; set; }
    
    [MaxLength(500)]
    public string? UserAgent { get; set; }
    
    // Navigation properties
    [ForeignKey(nameof(UserId))]
    public virtual User User { get; set; } = null!;
}

public enum AuditAction
{
    Create,
    Update,
    Delete,
    Login,
    Logout,
    View,
    Export,
    Import
}
