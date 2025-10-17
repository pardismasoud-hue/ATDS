using ATDS.Core.Entities;
using ATDS.Core.Interfaces;
using ATDS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ATDS.Infrastructure.Services;

public class AttendanceRepository : BaseRepository<AttendanceRecord>, IAttendanceRepository
{
    public AttendanceRepository(AtdsDbContext context) : base(context)
    {
    }

    public async Task<IEnumerable<AttendanceRecord>> GetByEmployeeIdAsync(int employeeId)
    {
        return await _dbSet
            .Include(ar => ar.Employee)
            .Where(ar => ar.EmployeeId == employeeId)
            .OrderByDescending(ar => ar.Timestamp)
            .ToListAsync();
    }

    public async Task<IEnumerable<AttendanceRecord>> GetByEmployeeAndDateRangeAsync(int employeeId, DateTime startDate, DateTime endDate)
    {
        return await _dbSet
            .Include(ar => ar.Employee)
            .Where(ar => ar.EmployeeId == employeeId &&
                        ar.Timestamp >= startDate &&
                        ar.Timestamp <= endDate)
            .OrderBy(ar => ar.Timestamp)
            .ToListAsync();
    }

    public async Task<IEnumerable<AttendanceRecord>> GetByDateRangeAsync(DateTime startDate, DateTime endDate)
    {
        return await _dbSet
            .Include(ar => ar.Employee)
            .ThenInclude(e => e.Store)
            .Where(ar => ar.Timestamp >= startDate && ar.Timestamp <= endDate)
            .OrderBy(ar => ar.Timestamp)
            .ToListAsync();
    }

    public async Task<AttendanceRecord?> GetLastAttendanceAsync(int employeeId)
    {
        return await _dbSet
            .Include(ar => ar.Employee)
            .Where(ar => ar.EmployeeId == employeeId)
            .OrderByDescending(ar => ar.Timestamp)
            .FirstOrDefaultAsync();
    }

    public async Task<IEnumerable<AttendanceRecord>> GetTodayAttendanceAsync()
    {
        var today = DateTime.Today;
        var tomorrow = today.AddDays(1);
        
        return await _dbSet
            .Include(ar => ar.Employee)
            .ThenInclude(e => e.Store)
            .Where(ar => ar.Timestamp >= today && ar.Timestamp < tomorrow)
            .OrderBy(ar => ar.Timestamp)
            .ToListAsync();
    }
}
