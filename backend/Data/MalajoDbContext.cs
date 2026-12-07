using Microsoft.EntityFrameworkCore;

namespace Malajo.Api.Data;

public class MalajoDbContext : DbContext
{
    public MalajoDbContext(DbContextOptions<MalajoDbContext> options)
        : base(options) { }
}