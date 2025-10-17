using System.ComponentModel.DataAnnotations;

namespace ATDS.Core.DTOs;

public class LeavePermitDto
{
    public int Id { get; set; }
    public int EmployeeId { get; set; }
    public string EmployeeName { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public DateTime StartDateTime { get; set; }
    public DateTime EndDateTime { get; set; }
    public string? Description { get; set; }
    public string Status { get; set; } = string.Empty;
    public int? ApprovedBy { get; set; }
    public string? ApprovedByName { get; set; }
    public DateTime? ApprovedAt { get; set; }
    public string? ApprovalNote { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class CreateLeavePermitDto
{
    [Required]
    public int EmployeeId { get; set; }
    
    [Required]
    public string Type { get; set; } = string.Empty;
    
    [Required]
    public DateTime StartDateTime { get; set; }
    
    [Required]
    public DateTime EndDateTime { get; set; }
    
    [MaxLength(500)]
    public string? Description { get; set; }
}

public class UpdateLeavePermitDto
{
    [Required]
    public int Id { get; set; }
    
    [Required]
    public string Status { get; set; } = string.Empty;
    
    [MaxLength(500)]
    public string? ApprovalNote { get; set; }
}

public class LeaveFilterDto
{
    public int? EmployeeId { get; set; }
    public int? StoreId { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public string? Type { get; set; }
    public string? Status { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 50;
}
