using ATDS.Core.DTOs;

namespace ATDS.Core.Interfaces;

public interface IPayrollService
{
    Task<PayrollCycleDto> CalculatePayrollAsync(int employeeId, DateTime startDate, DateTime endDate);
    Task<PayrollCycleDto> ProcessPayrollAsync(int employeeId, DateTime startDate, DateTime endDate);
    Task<DateTime> CalculateNextPayDateAsync(int employeeId, DateTime currentPayDate);
    Task<bool> ShouldDelayPaymentAsync(int employeeId, DateTime payDate);
    Task<IEnumerable<PayrollCycleDto>> GetPayrollHistoryAsync(int employeeId);
}
