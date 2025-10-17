using System.ComponentModel.DataAnnotations;

namespace ATDS.Core.DTOs;

public class AttendanceRecordDto
{
    public int Id { get; set; }
    public int EmployeeId { get; set; }
    public string EmployeeName { get; set; } = string.Empty;
    public string EmployeeCode { get; set; } = string.Empty;
    public DateTime Timestamp { get; set; }
    public string Type { get; set; } = string.Empty;
    public string Source { get; set; } = string.Empty;
    public string? Note { get; set; }
    public bool IsManualEntry { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class RecordAttendanceDto
{
    [Required]
    public int EmployeeId { get; set; }
    
    [Required]
    public string Type { get; set; } = string.Empty; // IN/OUT
    
    public DateTime? Timestamp { get; set; }
    
    [MaxLength(500)]
    public string? Note { get; set; }
    
    public bool IsManualEntry { get; set; } = false;
}

public class AttendanceFilterDto
{
    public int? EmployeeId { get; set; }
    public int? StoreId { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public string? Type { get; set; }
    public string? Source { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 50;
}

public class AttendanceSummaryDto
{
    public int EmployeeId { get; set; }
    public string EmployeeName { get; set; } = string.Empty;
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public decimal TotalWorkedHours { get; set; }
    public decimal TotalLeaveHours { get; set; }
    public decimal OvertimeHours { get; set; }
    public int LateCount { get; set; }
    public int EarlyLeaveCount { get; set; }
    public int AbsentDays { get; set; }
    public List<AttendanceRecordDto> Records { get; set; } = new();
}
