using ATDS.Core.Entities;

namespace ATDS.Core.Interfaces;

public interface ILeaveRepository : IRepository<LeavePermit>
{
    Task<IEnumerable<LeavePermit>> GetByEmployeeIdAsync(int employeeId);
    Task<IEnumerable<LeavePermit>> GetByEmployeeAndDateRangeAsync(int employeeId, DateTime startDate, DateTime endDate);
    Task<IEnumerable<LeavePermit>> GetPendingApprovalsAsync();
    Task<IEnumerable<LeavePermit>> GetByStatusAsync(string status);
    Task<decimal> GetTotalLeaveHoursAsync(int employeeId, DateTime startDate, DateTime endDate);
}
