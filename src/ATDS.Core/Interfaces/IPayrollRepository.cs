using ATDS.Core.Entities;

namespace ATDS.Core.Interfaces;

public interface IPayrollRepository : IRepository<PayrollCycle>
{
    Task<IEnumerable<PayrollCycle>> GetByEmployeeIdAsync(int employeeId);
    Task<IEnumerable<PayrollCycle>> GetByDateRangeAsync(DateTime startDate, DateTime endDate);
    Task<PayrollCycle?> GetCurrentCycleAsync(int employeeId);
    Task<IEnumerable<PayrollCycle>> GetPendingPaymentsAsync();
}
