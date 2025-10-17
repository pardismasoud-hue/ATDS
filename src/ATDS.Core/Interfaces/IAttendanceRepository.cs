using ATDS.Core.Entities;

namespace ATDS.Core.Interfaces;

public interface IAttendanceRepository : IRepository<AttendanceRecord>
{
    Task<IEnumerable<AttendanceRecord>> GetByEmployeeIdAsync(int employeeId);
    Task<IEnumerable<AttendanceRecord>> GetByEmployeeAndDateRangeAsync(int employeeId, DateTime startDate, DateTime endDate);
    Task<IEnumerable<AttendanceRecord>> GetByDateRangeAsync(DateTime startDate, DateTime endDate);
    Task<AttendanceRecord?> GetLastAttendanceAsync(int employeeId);
    Task<IEnumerable<AttendanceRecord>> GetTodayAttendanceAsync();
}
