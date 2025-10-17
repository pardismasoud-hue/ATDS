using ATDS.Core.Entities;

namespace ATDS.Core.Interfaces;

public interface IEmployeeRepository : IRepository<Employee>
{
    Task<Employee?> GetByEmployeeCodeAsync(string employeeCode);
    Task<Employee?> GetBySsnAsync(string ssn);
    Task<IEnumerable<Employee>> GetByStoreIdAsync(int storeId);
    Task<IEnumerable<Employee>> SearchAsync(string query);
    Task<IEnumerable<Employee>> GetActiveEmployeesAsync();
}
