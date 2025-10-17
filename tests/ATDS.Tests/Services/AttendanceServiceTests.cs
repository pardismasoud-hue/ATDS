using ATDS.Core.DTOs;
using ATDS.Core.Entities;
using ATDS.Core.Interfaces;
using ATDS.Infrastructure.Services;
using Microsoft.EntityFrameworkCore;
using ATDS.Infrastructure.Data;
using Xunit;
using FluentAssertions;

namespace ATDS.Tests.Services;

public class AttendanceServiceTests : IDisposable
{
    private readonly AtdsDbContext _context;
    private readonly IAttendanceService _attendanceService;
    private readonly IEmployeeRepository _employeeRepository;
    private readonly IAttendanceRepository _attendanceRepository;

    public AttendanceServiceTests()
    {
        var options = new DbContextOptionsBuilder<AtdsDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;

        _context = new AtdsDbContext(options);
        _employeeRepository = new EmployeeRepository(_context);
        _attendanceRepository = new AttendanceRepository(_context);
        _attendanceService = new AttendanceService(_attendanceRepository, _employeeRepository);

        SeedTestData();
    }

    [Fact]
    public async Task RecordAttendanceAsync_ValidEmployee_ShouldReturnAttendanceRecord()
    {
        // Arrange
        var recordDto = new RecordAttendanceDto
        {
            EmployeeId = 1,
            Type = "IN",
            Timestamp = DateTime.UtcNow,
            Note = "Test attendance"
        };

        // Act
        var result = await _attendanceService.RecordAttendanceAsync(recordDto);

        // Assert
        result.Should().NotBeNull();
        result.EmployeeId.Should().Be(1);
        result.Type.Should().Be("IN");
        result.Note.Should().Be("Test attendance");
    }

    [Fact]
    public async Task RecordAttendanceAsync_InvalidEmployee_ShouldThrowArgumentException()
    {
        // Arrange
        var recordDto = new RecordAttendanceDto
        {
            EmployeeId = 999, // Non-existent employee
            Type = "IN",
            Timestamp = DateTime.UtcNow
        };

        // Act & Assert
        await Assert.ThrowsAsync<ArgumentException>(() => _attendanceService.RecordAttendanceAsync(recordDto));
    }

    [Fact]
    public async Task GetAttendanceSummaryAsync_ValidEmployee_ShouldReturnSummary()
    {
        // Arrange
        var employeeId = 1;
        var startDate = DateTime.Today.AddDays(-7);
        var endDate = DateTime.Today;

        // Act
        var result = await _attendanceService.GetAttendanceSummaryAsync(employeeId, startDate, endDate);

        // Assert
        result.Should().NotBeNull();
        result.EmployeeId.Should().Be(employeeId);
        result.StartDate.Should().Be(startDate);
        result.EndDate.Should().Be(endDate);
    }

    private void SeedTestData()
    {
        var store = new Store
        {
            Id = 1,
            Name = "Test Store",
            Address = "Test Address",
            IsActive = true
        };

        var employee = new Employee
        {
            Id = 1,
            EmployeeCode = "EMP001",
            FirstName = "John",
            LastName = "Doe",
            HireDate = DateTime.Today.AddDays(-30),
            StoreId = 1,
            BaseSalary = 50000,
            IsActive = true
        };

        _context.Stores.Add(store);
        _context.Employees.Add(employee);
        _context.SaveChanges();
    }

    public void Dispose()
    {
        _context.Dispose();
    }
}
