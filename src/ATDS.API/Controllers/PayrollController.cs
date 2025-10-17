using ATDS.Core.DTOs;
using ATDS.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ATDS.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin,HR,Manager")]
public class PayrollController : ControllerBase
{
    private readonly IPayrollService _payrollService;
    private readonly ILogger<PayrollController> _logger;

    public PayrollController(IPayrollService payrollService, ILogger<PayrollController> logger)
    {
        _payrollService = payrollService;
        _logger = logger;
    }

    [HttpPost("calculate")]
    public async Task<ActionResult<PayrollCycleDto>> CalculatePayroll([FromBody] PayrollCalculationRequestDto request)
    {
        try
        {
            var result = await _payrollService.CalculatePayrollAsync(
                request.EmployeeId, 
                request.StartDate, 
                request.EndDate);
            
            return Ok(result);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error calculating payroll for employee {EmployeeId}", request.EmployeeId);
            return StatusCode(500, new { message = "An error occurred while calculating payroll" });
        }
    }

    [HttpPost("process")]
    public async Task<ActionResult<PayrollCycleDto>> ProcessPayroll([FromBody] PayrollCalculationRequestDto request)
    {
        try
        {
            var result = await _payrollService.ProcessPayrollAsync(
                request.EmployeeId, 
                request.StartDate, 
                request.EndDate);
            
            _logger.LogInformation("Payroll processed for employee {EmployeeId}", request.EmployeeId);
            return Ok(result);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error processing payroll for employee {EmployeeId}", request.EmployeeId);
            return StatusCode(500, new { message = "An error occurred while processing payroll" });
        }
    }

    [HttpGet("history/{employeeId}")]
    public async Task<ActionResult<IEnumerable<PayrollCycleDto>>> GetPayrollHistory(int employeeId)
    {
        try
        {
            var history = await _payrollService.GetPayrollHistoryAsync(employeeId);
            return Ok(history);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving payroll history for employee {EmployeeId}", employeeId);
            return StatusCode(500, new { message = "An error occurred while retrieving payroll history" });
        }
    }

    [HttpGet("next-pay-date/{employeeId}")]
    public async Task<ActionResult<DateTime>> GetNextPayDate(int employeeId, [FromQuery] DateTime? currentPayDate = null)
    {
        try
        {
            var payDate = currentPayDate ?? DateTime.UtcNow;
            var nextPayDate = await _payrollService.CalculateNextPayDateAsync(employeeId, payDate);
            return Ok(new { nextPayDate });
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error calculating next pay date for employee {EmployeeId}", employeeId);
            return StatusCode(500, new { message = "An error occurred while calculating next pay date" });
        }
    }

    [HttpPost("check-delay")]
    public async Task<ActionResult<bool>> CheckPaymentDelay([FromBody] PaymentDelayCheckDto request)
    {
        try
        {
            var shouldDelay = await _payrollService.ShouldDelayPaymentAsync(request.EmployeeId, request.PayDate);
            return Ok(new { shouldDelay });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error checking payment delay for employee {EmployeeId}", request.EmployeeId);
            return StatusCode(500, new { message = "An error occurred while checking payment delay" });
        }
    }
}

public class PayrollCalculationRequestDto
{
    public int EmployeeId { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
}

public class PaymentDelayCheckDto
{
    public int EmployeeId { get; set; }
    public DateTime PayDate { get; set; }
}
