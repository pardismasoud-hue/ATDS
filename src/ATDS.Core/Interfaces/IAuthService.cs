using ATDS.Core.DTOs;

namespace ATDS.Core.Interfaces;

public interface IAuthService
{
    Task<AuthResultDto> LoginAsync(LoginDto loginDto);
    Task<AuthResultDto> RefreshTokenAsync(string refreshToken);
    Task LogoutAsync(int userId);
    Task<bool> ValidateUserAsync(string username, string password);
    Task<string> GenerateJwtTokenAsync(UserDto user);
    Task<string> GenerateRefreshTokenAsync();
}
