using ATDS.Infrastructure.Data;
using ATDS.Core.Entities;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace ATDS.API.Middleware;

public class AuditMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<AuditMiddleware> _logger;

    public AuditMiddleware(RequestDelegate next, ILogger<AuditMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context, AtdsDbContext dbContext)
    {
        // Skip audit for certain paths
        if (ShouldSkipAudit(context.Request.Path))
        {
            await _next(context);
            return;
        }

        var userId = GetUserId(context);
        var action = GetAction(context.Request.Method);
        var entityType = GetEntityType(context.Request.Path);
        var entityId = GetEntityId(context.Request.Path);

        await _next(context);

        // Log audit entry
        if (userId.HasValue && !string.IsNullOrEmpty(action))
        {
            try
            {
                var auditLog = new AuditLog
                {
                    UserId = userId.Value,
                    Action = action,
                    EntityType = entityType,
                    EntityId = entityId,
                    Description = $"{action} {entityType}",
                    IpAddress = context.Connection.RemoteIpAddress?.ToString(),
                    UserAgent = context.Request.Headers["User-Agent"].ToString(),
                    Timestamp = DateTime.UtcNow
                };

                dbContext.AuditLogs.Add(auditLog);
                await dbContext.SaveChangesAsync();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to create audit log entry");
            }
        }
    }

    private static bool ShouldSkipAudit(PathString path)
    {
        var skipPaths = new[]
        {
            "/swagger",
            "/health",
            "/api/auth/login",
            "/api/auth/refresh"
        };

        return skipPaths.Any(skipPath => path.StartsWithSegments(skipPath));
    }

    private static int? GetUserId(HttpContext context)
    {
        var userIdClaim = context.User.FindFirst(ClaimTypes.NameIdentifier);
        return userIdClaim != null ? int.Parse(userIdClaim.Value) : null;
    }

    private static string GetAction(string method)
    {
        return method.ToUpper() switch
        {
            "GET" => "View",
            "POST" => "Create",
            "PUT" => "Update",
            "PATCH" => "Update",
            "DELETE" => "Delete",
            _ => "Unknown"
        };
    }

    private static string GetEntityType(PathString path)
    {
        var segments = path.Value.Split('/', StringSplitOptions.RemoveEmptyEntries);
        return segments.Length >= 3 ? segments[2] : "Unknown";
    }

    private static int? GetEntityId(PathString path)
    {
        var segments = path.Value.Split('/', StringSplitOptions.RemoveEmptyEntries);
        if (segments.Length >= 4 && int.TryParse(segments[3], out var id))
        {
            return id;
        }
        return null;
    }
}
