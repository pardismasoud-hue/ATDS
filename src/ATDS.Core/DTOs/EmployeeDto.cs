using System.ComponentModel.DataAnnotations;

namespace ATDS.Core.DTOs;

public class EmployeeDto
{
    public int Id { get; set; }
    public string EmployeeCode { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string? Ssn { get; set; }
    public DateTime HireDate { get; set; }
    public int StoreId { get; set; }
    public string StoreName { get; set; } = string.Empty;
    public decimal BaseSalary { get; set; }
    public decimal TransportationAllowance { get; set; }
    public decimal LunchAllowance { get; set; }
    public decimal ChildAllowance { get; set; }
    public decimal BonusPercent { get; set; }
    public decimal OtherPercent { get; set; }
    public bool IsActive { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class CreateEmployeeDto
{
    [Required]
    [MaxLength(50)]
    public string EmployeeCode { get; set; } = string.Empty;
    
    [Required]
    [MaxLength(100)]
    public string FirstName { get; set; } = string.Empty;
    
    [Required]
    [MaxLength(100)]
    public string LastName { get; set; } = string.Empty;
    
    [MaxLength(50)]
    public string? Ssn { get; set; }
    
    [Required]
    public DateTime HireDate { get; set; }
    
    [Required]
    public int StoreId { get; set; }
    
    [Required]
    [Range(0, double.MaxValue)]
    public decimal BaseSalary { get; set; }
    
    [Range(0, double.MaxValue)]
    public decimal TransportationAllowance { get; set; }
    
    [Range(0, double.MaxValue)]
    public decimal LunchAllowance { get; set; }
    
    [Range(0, double.MaxValue)]
    public decimal ChildAllowance { get; set; }
    
    [Range(0, 100)]
    public decimal BonusPercent { get; set; }
    
    [Range(0, 100)]
    public decimal OtherPercent { get; set; }
}

public class UpdateEmployeeDto : CreateEmployeeDto
{
    [Required]
    public int Id { get; set; }
    
    public bool IsActive { get; set; } = true;
}
