using ATDS.Core.Entities;
using ATDS.Core.Interfaces;
using ATDS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ATDS.Infrastructure.Services;

public class PayrollRepository : BaseRepository<PayrollCycle>, IPayrollRepository
{
    public PayrollRepository(AtdsDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<PayrollCycle>> GetByEmployeeIdAsync(int employeeId)
    {
        return await _dbSet
            .Include(pc => pc.Employee)
            .Where(pc => pc.EmployeeId == employeeId)
            .OrderByDescending(pc => pc.CycleStartDate)
            .ToListAsync();
    }

    public async Task<IEnumerable<PayrollCycle>> GetByDateRangeAsync(DateTime startDate, DateTime endDate)
    {
        return await _dbSet
            .Include(pc => pc.Employee)
            .ThenInclude(e => e.Store)
            .Where(pc => pc.CycleStartDate <= endDate && pc.CycleEndDate >= startDate)
            .OrderBy(pc => pc.CycleStartDate)
            .ToListAsync();
    }

    public async Task<PayrollCycle?> GetCurrentCycleAsync(int employeeId)
    {
        var now = DateTime.UtcNow;
        return await _dbSet
            .Include(pc => pc.Employee)
            .Where(pc => pc.EmployeeId == employeeId &&
                        pc.CycleStartDate <= now &&
                        pc.CycleEndDate >= now)
            .FirstOrDefaultAsync();
    }

    public async Task<IEnumerable<PayrollCycle>> GetPendingPaymentsAsync()
    {
        return await _dbSet
            .Include(pc => pc.Employee)
            .ThenInclude(e => e.Store)
            .Where(pc => pc.Status == "Pending" && pc.ScheduledPayDate <= DateTime.UtcNow)
            .OrderBy(pc => pc.ScheduledPayDate)
            .ToListAsync();
    }
}
