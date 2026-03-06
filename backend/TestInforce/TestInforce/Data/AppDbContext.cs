
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using TestInforce.Models;
using UrlShortener.Models;

namespace TestInforce.Data;

public class AppDbContext : IdentityDbContext<ApplicationUser>
{
    public DbSet<ShortUrl> ShortUrls => Set<ShortUrl>();
    public DbSet<About> About => Set<About>();
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<ShortUrl>()
            .HasIndex(x => x.ShortCode)
            .IsUnique();

        builder.Entity<ShortUrl>()
            .HasIndex(x => x.OriginalUrl)
            .IsUnique();

        builder.Entity<ShortUrl>()
            .HasOne(x => x.CreatedBy)
            .WithMany()
            .HasForeignKey(x => x.CreatedById)
            .OnDelete(DeleteBehavior.Cascade);
    }
}