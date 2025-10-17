using ATDS.Core.DTOs;

namespace ATDS.Core.Interfaces;

public interface IAttendanceService
{
    Task<AttendanceRecordDto> RecordAttendanceAsync(RecordAttendanceDto recordDto);
    Task<IEnumerable<AttendanceRecordDto>> GetAttendanceRecordsAsync(AttendanceFilterDto filter);
    Task<AttendanceSummaryDto> GetAttendanceSummaryAsync(int employeeId, DateTime startDate, DateTime endDate);
    Task<IEnumerable<AttendanceRecordDto>> GetTodayAttendanceAsync();
}
