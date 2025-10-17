using ATDS.Core.DTOs;
using ATDS.Core.Entities;
using ATDS.Core.Interfaces;

namespace ATDS.Infrastructure.Services;

public class AttendanceService : IAttendanceService
{
    private readonly IAttendanceRepository _attendanceRepository;
    private readonly IEmployeeRepository _employeeRepository;

    public AttendanceService(IAttendanceRepository attendanceRepository, IEmployeeRepository employeeRepository)
    {
        _attendanceRepository = attendanceRepository;
        _employeeRepository = employeeRepository;
    }

    public async Task<AttendanceRecordDto> RecordAttendanceAsync(RecordAttendanceDto recordDto)
    {
        var employee = await _employeeRepository.GetByIdAsync(recordDto.EmployeeId);
        if (employee == null)
        {
            throw new ArgumentException("Employee not found");
        }

        var attendanceRecord = new AttendanceRecord
        {
            EmployeeId = recordDto.EmployeeId,
            Timestamp = recordDto.Timestamp ?? DateTime.UtcNow,
            Type = recordDto.Type,
            Source = recordDto.IsManualEntry ? "manual" : "kiosk",
            Note = recordDto.Note,
            IsManualEntry = recordDto.IsManualEntry
        };

        var savedRecord = await _attendanceRepository.AddAsync(attendanceRecord);

        return MapToDto(savedRecord, employee);
    }

    public async Task<IEnumerable<AttendanceRecordDto>> GetAttendanceRecordsAsync(AttendanceFilterDto filter)
    {
        var query = _attendanceRepository.GetAllAsync().Result.AsQueryable();

        if (filter.EmployeeId.HasValue)
        {
            query = query.Where(ar => ar.EmployeeId == filter.EmployeeId.Value);
        }

        if (filter.StartDate.HasValue)
        {
            query = query.Where(ar => ar.Timestamp >= filter.StartDate.Value);
        }

        if (filter.EndDate.HasValue)
        {
            query = query.Where(ar => ar.Timestamp <= filter.EndDate.Value);
        }

        if (!string.IsNullOrEmpty(filter.Type))
        {
            query = query.Where(ar => ar.Type == filter.Type);
        }

        if (!string.IsNullOrEmpty(filter.Source))
        {
            query = query.Where(ar => ar.Source == filter.Source);
        }

        var records = await Task.FromResult(query
            .OrderByDescending(ar => ar.Timestamp)
            .Skip((filter.Page - 1) * filter.PageSize)
            .Take(filter.PageSize)
            .ToList());

        var result = new List<AttendanceRecordDto>();
        foreach (var record in records)
        {
            var employee = await _employeeRepository.GetByIdAsync(record.EmployeeId);
            result.Add(MapToDto(record, employee!));
        }

        return result;
    }

    public async Task<AttendanceSummaryDto> GetAttendanceSummaryAsync(int employeeId, DateTime startDate, DateTime endDate)
    {
        var employee = await _employeeRepository.GetByIdAsync(employeeId);
        if (employee == null)
        {
            throw new ArgumentException("Employee not found");
        }

        var records = await _attendanceRepository.GetByEmployeeAndDateRangeAsync(employeeId, startDate, endDate);
        var orderedRecords = records.OrderBy(r => r.Timestamp).ToList();

        var summary = new AttendanceSummaryDto
        {
            EmployeeId = employeeId,
            EmployeeName = $"{employee.FirstName} {employee.LastName}",
            StartDate = startDate,
            EndDate = endDate,
            Records = orderedRecords.Select(r => MapToDto(r, employee)).ToList()
        };

        // Calculate worked hours
        decimal totalWorkedHours = 0;
        int lateCount = 0;
        int earlyLeaveCount = 0;

        for (int i = 0; i < orderedRecords.Count; i += 2)
        {
            if (i + 1 < orderedRecords.Count)
            {
                var inRecord = orderedRecords[i];
                var outRecord = orderedRecords[i + 1];

                if (inRecord.Type == "IN" && outRecord.Type == "OUT")
                {
                    var workedHours = (decimal)(outRecord.Timestamp - inRecord.Timestamp).TotalHours;
                    totalWorkedHours += workedHours;

                    // Check for late arrival (assuming 9 AM start time)
                    var expectedStart = inRecord.Timestamp.Date.AddHours(9);
                    if (inRecord.Timestamp > expectedStart.AddMinutes(15)) // 15 minutes grace period
                    {
                        lateCount++;
                    }

                    // Check for early leave (assuming 5 PM end time)
                    var expectedEnd = outRecord.Timestamp.Date.AddHours(17);
                    if (outRecord.Timestamp < expectedEnd.AddMinutes(-15)) // 15 minutes grace period
                    {
                        earlyLeaveCount++;
                    }
                }
            }
        }

        summary.TotalWorkedHours = totalWorkedHours;
        summary.LateCount = lateCount;
        summary.EarlyLeaveCount = earlyLeaveCount;

        return summary;
    }

    public async Task<IEnumerable<AttendanceRecordDto>> GetTodayAttendanceAsync()
    {
        var records = await _attendanceRepository.GetTodayAttendanceAsync();
        var result = new List<AttendanceRecordDto>();

        foreach (var record in records)
        {
            var employee = await _employeeRepository.GetByIdAsync(record.EmployeeId);
            if (employee != null)
            {
                result.Add(MapToDto(record, employee));
            }
        }

        return result;
    }

    private static AttendanceRecordDto MapToDto(AttendanceRecord record, Employee employee)
    {
        return new AttendanceRecordDto
        {
            Id = record.Id,
            EmployeeId = record.EmployeeId,
            EmployeeName = $"{employee.FirstName} {employee.LastName}",
            EmployeeCode = employee.EmployeeCode,
            Timestamp = record.Timestamp,
            Type = record.Type,
            Source = record.Source,
            Note = record.Note,
            IsManualEntry = record.IsManualEntry,
            CreatedAt = record.CreatedAt
        };
    }
}
