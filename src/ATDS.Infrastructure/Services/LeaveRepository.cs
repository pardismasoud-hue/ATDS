using ATDS.Core.Entities;
using ATDS.Core.Interfaces;
using ATDS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ATDS.Infrastructure.Services;

public class LeaveRepository : BaseRepository<LeavePermit>, ILeaveRepository
{
    public LeaveRepository(AtdsDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<LeavePermit>> GetByEmployeeIdAsync(int employeeId)
    {
        return await _dbSet
            .Include(lp => lp.Employee)
            .Where(lp => lp.EmployeeId == employeeId)
            .OrderByDescending(lp => lp.StartDateTime)
            .ToListAsync();
    }

    public async Task<IEnumerable<LeavePermit>> GetByEmployeeAndDateRangeAsync(int employeeId, DateTime startDate, DateTime endDate)
    {
        return await _dbSet
            .Include(lp => lp.Employee)
            .Where(lp => lp.EmployeeId == employeeId &&
                        lp.StartDateTime <= endDate &&
                        lp.EndDateTime >= startDate)
            .OrderBy(lp => lp.StartDateTime)
            .ToListAsync();
    }

    public async Task<IEnumerable<LeavePermit>> GetPendingApprovalsAsync()
    {
        return await _dbSet
            .Include(lp => lp.Employee)
            .ThenInclude(e => e.Store)
            .Where(lp => lp.Status == "Pending")
            .OrderBy(lp => lp.CreatedAt)
            .ToListAsync();
    }

    public async Task<IEnumerable<LeavePermit>> GetByStatusAsync(string status)
    {
        return await _dbSet
            .Include(lp => lp.Employee)
            .ThenInclude(e => e.Store)
            .Where(lp => lp.Status == status)
            .OrderByDescending(lp => lp.CreatedAt)
            .ToListAsync();
    }

    public async Task<decimal> GetTotalLeaveHoursAsync(int employeeId, DateTime startDate, DateTime endDate)
    {
        var leaves = await _dbSet
            .Where(lp => lp.EmployeeId == employeeId &&
                        lp.Status == "Approved" &&
                        lp.StartDateTime <= endDate &&
                        lp.EndDateTime >= startDate)
            .ToListAsync();

        decimal totalHours = 0;
        foreach (var leave in leaves)
        {
            var actualStart = leave.StartDateTime > startDate ? leave.StartDateTime : startDate;
            var actualEnd = leave.EndDateTime < endDate ? leave.EndDateTime : endDate;
            var duration = (decimal)(actualEnd - actualStart).TotalHours;
            totalHours += duration;
        }

        return totalHours;
    }
}
