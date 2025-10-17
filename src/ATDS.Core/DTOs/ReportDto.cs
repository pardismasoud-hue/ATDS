namespace ATDS.Core.DTOs;

public class ReportFilterDto
{
    public int? EmployeeId { get; set; }
    public int? StoreId { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public string? EmployeeCode { get; set; }
    public string? EmployeeName { get; set; }
    public string? Status { get; set; }
    public string? Type { get; set; }
    public string Format { get; set; } = "pdf"; // pdf, excel, csv
}

public class ReportTemplateDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? Filters { get; set; } // JSON
    public string? Columns { get; set; } // JSON
    public bool IsDefault { get; set; }
    public bool IsActive { get; set; }
}
