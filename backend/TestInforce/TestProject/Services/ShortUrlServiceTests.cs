using System;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using TestInforce.Data;
using TestInforce.Models;
using TestInforce.Services;
using UrlShortener.DTOs;
using UrlShortener.Models;
using Xunit;

public class ShortUrlServiceTests
{
    private AppDbContext GetInMemoryDb()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        return new AppDbContext(options);
    }

    [Fact]
    public async Task CreateAsync_AddsShortUrl()
    {
        var db = GetInMemoryDb();
        var service = new ShortUrlService(db);

        var user = new ApplicationUser { Id = "1", Email = "test@test.com" };
        db.Users.Add(user);
        await db.SaveChangesAsync();

        var dto = await service.CreateAsync("https://google.com", "1");

        Assert.NotNull(dto);
        Assert.Equal("https://google.com", dto.OriginalUrl);
        Assert.NotNull(dto.ShortCode);
    }

    [Fact]
    public async Task FindByOriginalUrlAsync_ReturnsUrl()
    {
        var db = GetInMemoryDb();
        var service = new ShortUrlService(db);

        var user = new ApplicationUser { Id = "1", Email = "test@test.com" };
        db.Users.Add(user);

        db.ShortUrls.Add(new ShortUrl
        {
            Id = Guid.NewGuid(),
            OriginalUrl = "https://test.com",
            ShortCode = "abcd1234",
            CreatedById = "1",
            CreatedDate = DateTime.UtcNow
        });
        await db.SaveChangesAsync();

        var result = await service.FindByOriginalUrlAsync("https://test.com");

        Assert.NotNull(result);
        Assert.Equal("abcd1234", result.ShortCode);
    }
}