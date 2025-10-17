using ATDS.Core.DTOs;
using ATDS.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ATDS.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class EmployeesController : ControllerBase
{
    private readonly IEmployeeRepository _employeeRepository;
    private readonly ILogger<EmployeesController> _logger;

    public EmployeesController(IEmployeeRepository employeeRepository, ILogger<EmployeesController> logger)
    {
        _employeeRepository = employeeRepository;
        _logger = logger;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<EmployeeDto>>> GetEmployees([FromQuery] string? search = null)
    {
        try
        {
            IEnumerable<ATDS.Core.Entities.Employee> employees;

            if (!string.IsNullOrEmpty(search))
            {
                employees = await _employeeRepository.SearchAsync(search);
            }
            else
            {
                employees = await _employeeRepository.GetActiveEmployeesAsync();
            }

            var result = employees.Select(MapToDto);
            return Ok(result);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving employees");
            return StatusCode(500, new { message = "An error occurred while retrieving employees" });
        }
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<EmployeeDto>> GetEmployee(int id)
    {
        try
        {
            var employee = await _employeeRepository.GetByIdAsync(id);
            if (employee == null)
            {
                return NotFound(new { message = "Employee not found" });
            }

            return Ok(MapToDto(employee));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving employee {EmployeeId}", id);
            return StatusCode(500, new { message = "An error occurred while retrieving the employee" });
        }
    }

    [HttpGet("search")]
    public async Task<ActionResult<IEnumerable<EmployeeDto>>> SearchEmployees([FromQuery] string query)
    {
        try
        {
            if (string.IsNullOrWhiteSpace(query))
            {
                return BadRequest(new { message = "Search query is required" });
            }

            var employees = await _employeeRepository.SearchAsync(query);
            var result = employees.Select(MapToDto);
            return Ok(result);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error searching employees with query: {Query}", query);
            return StatusCode(500, new { message = "An error occurred while searching employees" });
        }
    }

    [HttpPost]
    [Authorize(Roles = "Admin,HR")]
    public async Task<ActionResult<EmployeeDto>> CreateEmployee([FromBody] CreateEmployeeDto createDto)
    {
        try
        {
            // Check if employee code already exists
            var existingEmployee = await _employeeRepository.GetByEmployeeCodeAsync(createDto.EmployeeCode);
            if (existingEmployee != null)
            {
                return BadRequest(new { message = "Employee code already exists" });
            }

            // Check if SSN already exists (if provided)
            if (!string.IsNullOrEmpty(createDto.Ssn))
            {
                var existingSsn = await _employeeRepository.GetBySsnAsync(createDto.Ssn);
                if (existingSsn != null)
                {
                    return BadRequest(new { message = "SSN already exists" });
                }
            }

            var employee = new ATDS.Core.Entities.Employee
            {
                EmployeeCode = createDto.EmployeeCode,
                FirstName = createDto.FirstName,
                LastName = createDto.LastName,
                Ssn = createDto.Ssn,
                HireDate = createDto.HireDate,
                StoreId = createDto.StoreId,
                BaseSalary = createDto.BaseSalary,
                TransportationAllowance = createDto.TransportationAllowance,
                LunchAllowance = createDto.LunchAllowance,
                ChildAllowance = createDto.ChildAllowance,
                BonusPercent = createDto.BonusPercent,
                OtherPercent = createDto.OtherPercent,
                IsActive = true
            };

            var createdEmployee = await _employeeRepository.AddAsync(employee);
            _logger.LogInformation("Employee {EmployeeCode} created successfully", createDto.EmployeeCode);

            return CreatedAtAction(nameof(GetEmployee), new { id = createdEmployee.Id }, MapToDto(createdEmployee));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error creating employee {EmployeeCode}", createDto.EmployeeCode);
            return StatusCode(500, new { message = "An error occurred while creating the employee" });
        }
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin,HR")]
    public async Task<ActionResult<EmployeeDto>> UpdateEmployee(int id, [FromBody] UpdateEmployeeDto updateDto)
    {
        try
        {
            if (id != updateDto.Id)
            {
                return BadRequest(new { message = "ID mismatch" });
            }

            var employee = await _employeeRepository.GetByIdAsync(id);
            if (employee == null)
            {
                return NotFound(new { message = "Employee not found" });
            }

            // Check if employee code already exists (excluding current employee)
            var existingEmployee = await _employeeRepository.GetByEmployeeCodeAsync(updateDto.EmployeeCode);
            if (existingEmployee != null && existingEmployee.Id != id)
            {
                return BadRequest(new { message = "Employee code already exists" });
            }

            // Check if SSN already exists (if provided, excluding current employee)
            if (!string.IsNullOrEmpty(updateDto.Ssn))
            {
                var existingSsn = await _employeeRepository.GetBySsnAsync(updateDto.Ssn);
                if (existingSsn != null && existingSsn.Id != id)
                {
                    return BadRequest(new { message = "SSN already exists" });
                }
            }

            // Update employee properties
            employee.EmployeeCode = updateDto.EmployeeCode;
            employee.FirstName = updateDto.FirstName;
            employee.LastName = updateDto.LastName;
            employee.Ssn = updateDto.Ssn;
            employee.HireDate = updateDto.HireDate;
            employee.StoreId = updateDto.StoreId;
            employee.BaseSalary = updateDto.BaseSalary;
            employee.TransportationAllowance = updateDto.TransportationAllowance;
            employee.LunchAllowance = updateDto.LunchAllowance;
            employee.ChildAllowance = updateDto.ChildAllowance;
            employee.BonusPercent = updateDto.BonusPercent;
            employee.OtherPercent = updateDto.OtherPercent;
            employee.IsActive = updateDto.IsActive;

            await _employeeRepository.UpdateAsync(employee);
            _logger.LogInformation("Employee {EmployeeId} updated successfully", id);

            return Ok(MapToDto(employee));
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error updating employee {EmployeeId}", id);
            return StatusCode(500, new { message = "An error occurred while updating the employee" });
        }
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult> DeleteEmployee(int id)
    {
        try
        {
            var employee = await _employeeRepository.GetByIdAsync(id);
            if (employee == null)
            {
                return NotFound(new { message = "Employee not found" });
            }

            await _employeeRepository.DeleteAsync(employee);
            _logger.LogInformation("Employee {EmployeeId} deleted successfully", id);

            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error deleting employee {EmployeeId}", id);
            return StatusCode(500, new { message = "An error occurred while deleting the employee" });
        }
    }

    private static EmployeeDto MapToDto(ATDS.Core.Entities.Employee employee)
    {
        return new EmployeeDto
        {
            Id = employee.Id,
            EmployeeCode = employee.EmployeeCode,
            FirstName = employee.FirstName,
            LastName = employee.LastName,
            Ssn = employee.Ssn,
            HireDate = employee.HireDate,
            StoreId = employee.StoreId,
            StoreName = employee.Store?.Name ?? "",
            BaseSalary = employee.BaseSalary,
            TransportationAllowance = employee.TransportationAllowance,
            LunchAllowance = employee.LunchAllowance,
            ChildAllowance = employee.ChildAllowance,
            BonusPercent = employee.BonusPercent,
            OtherPercent = employee.OtherPercent,
            IsActive = employee.IsActive,
            CreatedAt = employee.CreatedAt
        };
    }
}
