using ATDS.Core.Entities;

namespace ATDS.Core.Interfaces;

public interface IUserRepository : IRepository<User>
{
    Task<User?> GetByUsernameAsync(string username);
    Task<User?> GetByEmailAsync(string email);
    Task<IEnumerable<User>> GetByStoreIdAsync(int storeId);
    Task<IEnumerable<User>> GetActiveUsersAsync();
}
