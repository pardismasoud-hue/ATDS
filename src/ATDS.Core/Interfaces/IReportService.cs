using ATDS.Core.DTOs;

namespace ATDS.Core.Interfaces;

public interface IReportService
{
    Task<byte[]> GenerateAttendanceReportAsync(ReportFilterDto filter, string format = "pdf");
    Task<byte[]> GeneratePayrollReportAsync(ReportFilterDto filter, string format = "pdf");
    Task<byte[]> GenerateEmployeeReportAsync(ReportFilterDto filter, string format = "pdf");
    Task<byte[]> GenerateLeaveReportAsync(ReportFilterDto filter, string format = "pdf");
}
