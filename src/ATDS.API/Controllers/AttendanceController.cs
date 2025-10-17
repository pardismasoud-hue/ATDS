using ATDS.Core.DTOs;
using ATDS.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace ATDS.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AttendanceController : ControllerBase
{
    private readonly IAttendanceService _attendanceService;
    private readonly ILogger<AttendanceController> _logger;

    public AttendanceController(IAttendanceService attendanceService, ILogger<AttendanceController> logger)
    {
        _attendanceService = attendanceService;
        _logger = logger;
    }

    [HttpPost("record")]
    public async Task<ActionResult<AttendanceRecordDto>> RecordAttendance([FromBody] RecordAttendanceDto recordDto)
    {
        try
        {
            var result = await _attendanceService.RecordAttendanceAsync(recordDto);
            _logger.LogInformation("Attendance recorded for employee {EmployeeId}: {Type}", 
                recordDto.EmployeeId, recordDto.Type);
            return Ok(result);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error recording attendance for employee {EmployeeId}", recordDto.EmployeeId);
            return StatusCode(500, new { message = "An error occurred while recording attendance" });
        }
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<AttendanceRecordDto>>> GetAttendanceRecords([FromQuery] AttendanceFilterDto filter)
    {
        try
        {
            var records = await _attendanceService.GetAttendanceRecordsAsync(filter);
            return Ok(records);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving attendance records");
            return StatusCode(500, new { message = "An error occurred while retrieving attendance records" });
        }
    }

    [HttpGet("today")]
    public async Task<ActionResult<IEnumerable<AttendanceRecordDto>>> GetTodayAttendance()
    {
        try
        {
            var records = await _attendanceService.GetTodayAttendanceAsync();
            return Ok(records);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving today's attendance");
            return StatusCode(500, new { message = "An error occurred while retrieving today's attendance" });
        }
    }

    [HttpGet("summary/{employeeId}")]
    public async Task<ActionResult<AttendanceSummaryDto>> GetAttendanceSummary(
        int employeeId, 
        [FromQuery] DateTime? startDate = null, 
        [FromQuery] DateTime? endDate = null)
    {
        try
        {
            var start = startDate ?? DateTime.Today.AddDays(-30);
            var end = endDate ?? DateTime.Today;

            var summary = await _attendanceService.GetAttendanceSummaryAsync(employeeId, start, end);
            return Ok(summary);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving attendance summary for employee {EmployeeId}", employeeId);
            return StatusCode(500, new { message = "An error occurred while retrieving attendance summary" });
        }
    }

    [HttpPost("kiosk")]
    [AllowAnonymous] // Allow anonymous access for kiosk mode
    public async Task<ActionResult<AttendanceRecordDto>> RecordKioskAttendance([FromBody] KioskAttendanceDto kioskDto)
    {
        try
        {
            var recordDto = new RecordAttendanceDto
            {
                EmployeeId = kioskDto.EmployeeId,
                Type = kioskDto.Type,
                Timestamp = DateTime.UtcNow,
                Note = kioskDto.Note,
                IsManualEntry = false
            };

            var result = await _attendanceService.RecordAttendanceAsync(recordDto);
            _logger.LogInformation("Kiosk attendance recorded for employee {EmployeeId}: {Type}", 
                kioskDto.EmployeeId, kioskDto.Type);
            return Ok(result);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error recording kiosk attendance for employee {EmployeeId}", kioskDto.EmployeeId);
            return StatusCode(500, new { message = "An error occurred while recording attendance" });
        }
    }
}

public class KioskAttendanceDto
{
    public int EmployeeId { get; set; }
    public string Type { get; set; } = string.Empty; // IN/OUT
    public string? Note { get; set; }
}
