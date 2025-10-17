using ATDS.Core.Entities;
using ATDS.Core.Interfaces;
using ATDS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace ATDS.Infrastructure.Services;

public class StoreRepository : BaseRepository<Store>, IStoreRepository
{
    public StoreRepository(AtdsDbContext context) : base(context)
    {
    }

    public async Task<Store?> GetByNameAsync(string name)
    {
        return await _dbSet.FirstOrDefaultAsync(s => s.Name == name);
    }

    public async Task<IEnumerable<Store>> GetActiveStoresAsync()
    {
        return await _dbSet.Where(s => s.IsActive).ToListAsync();
    }
}
