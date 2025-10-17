using ATDS.Core.Entities;
using ATDS.Core.Interfaces;
using ATDS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ATDS.Infrastructure.Services;

public class EmployeeRepository : BaseRepository<Employee>, IEmployeeRepository
{
    public EmployeeRepository(AtdsDbContext context) : base(context)
    {
    }

    public async Task<Employee?> GetByEmployeeCodeAsync(string employeeCode)
    {
        return await _dbSet
            .Include(e => e.Store)
            .FirstOrDefaultAsync(e => e.EmployeeCode == employeeCode);
    }

    public async Task<Employee?> GetBySsnAsync(string ssn)
    {
        return await _dbSet
            .Include(e => e.Store)
            .FirstOrDefaultAsync(e => e.Ssn == ssn);
    }

    public async Task<IEnumerable<Employee>> GetByStoreIdAsync(int storeId)
    {
        return await _dbSet
            .Include(e => e.Store)
            .Where(e => e.StoreId == storeId)
            .ToListAsync();
    }

    public async Task<IEnumerable<Employee>> SearchAsync(string query)
    {
        var searchTerm = query.ToLower();
        return await _dbSet
            .Include(e => e.Store)
            .Where(e => e.FirstName.ToLower().Contains(searchTerm) ||
                       e.LastName.ToLower().Contains(searchTerm) ||
                       e.EmployeeCode.ToLower().Contains(searchTerm) ||
                       (e.Ssn != null && e.Ssn.Contains(searchTerm)))
            .ToListAsync();
    }

    public async Task<IEnumerable<Employee>> GetActiveEmployeesAsync()
    {
        return await _dbSet
            .Include(e => e.Store)
            .Where(e => e.IsActive)
            .ToListAsync();
    }
}
