using ATDS.Core.Entities;

namespace ATDS.Core.Interfaces;

public interface IStoreRepository : IRepository<Store>
{
    Task<Store?> GetByNameAsync(string name);
    Task<IEnumerable<Store>> GetActiveStoresAsync();
}
