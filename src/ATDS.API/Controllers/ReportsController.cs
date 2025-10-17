using ATDS.Core.DTOs;
using ATDS.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ATDS.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ReportsController : ControllerBase
{
    private readonly IReportService _reportService;
    private readonly ILogger<ReportsController> _logger;

    public ReportsController(IReportService reportService, ILogger<ReportsController> logger)
    {
        _reportService = reportService;
        _logger = logger;
    }

    [HttpGet("attendance")]
    public async Task<ActionResult> GenerateAttendanceReport([FromQuery] ReportFilterDto filter)
    {
        try
        {
            var reportData = await _reportService.GenerateAttendanceReportAsync(filter, filter.Format);
            var contentType = GetContentType(filter.Format);
            var fileName = $"attendance_report_{DateTime.Now:yyyyMMdd_HHmmss}.{filter.Format}";

            return File(reportData, contentType, fileName);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error generating attendance report");
            return StatusCode(500, new { message = "An error occurred while generating the attendance report" });
        }
    }

    [HttpGet("payroll")]
    [Authorize(Roles = "Admin,HR,Manager")]
    public async Task<ActionResult> GeneratePayrollReport([FromQuery] ReportFilterDto filter)
    {
        try
        {
            var reportData = await _reportService.GeneratePayrollReportAsync(filter, filter.Format);
            var contentType = GetContentType(filter.Format);
            var fileName = $"payroll_report_{DateTime.Now:yyyyMMdd_HHmmss}.{filter.Format}";

            return File(reportData, contentType, fileName);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error generating payroll report");
            return StatusCode(500, new { message = "An error occurred while generating the payroll report" });
        }
    }

    [HttpGet("employees")]
    public async Task<ActionResult> GenerateEmployeeReport([FromQuery] ReportFilterDto filter)
    {
        try
        {
            var reportData = await _reportService.GenerateEmployeeReportAsync(filter, filter.Format);
            var contentType = GetContentType(filter.Format);
            var fileName = $"employee_report_{DateTime.Now:yyyyMMdd_HHmmss}.{filter.Format}";

            return File(reportData, contentType, fileName);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error generating employee report");
            return StatusCode(500, new { message = "An error occurred while generating the employee report" });
        }
    }

    [HttpGet("leaves")]
    public async Task<ActionResult> GenerateLeaveReport([FromQuery] ReportFilterDto filter)
    {
        try
        {
            var reportData = await _reportService.GenerateLeaveReportAsync(filter, filter.Format);
            var contentType = GetContentType(filter.Format);
            var fileName = $"leave_report_{DateTime.Now:yyyyMMdd_HHmmss}.{filter.Format}";

            return File(reportData, contentType, fileName);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error generating leave report");
            return StatusCode(500, new { message = "An error occurred while generating the leave report" });
        }
    }

    private static string GetContentType(string format)
    {
        return format.ToLower() switch
        {
            "pdf" => "application/pdf",
            "excel" or "xlsx" => "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "csv" => "text/csv",
            _ => "application/octet-stream"
        };
    }
}
