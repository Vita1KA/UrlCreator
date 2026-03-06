using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using TestInforce.Data;
using TestInforce.Services;
using Xunit;

public class AboutServiceTests
{
    private AppDbContext GetInMemoryDb()
    {
        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(System.Guid.NewGuid().ToString())
            .Options;
        return new AppDbContext(options);
    }

    [Fact]
    public async Task UpdateDescriptionAsync_AddsOrUpdatesDescription()
    {
        var db = GetInMemoryDb();
        var service = new AboutService(db);

        await service.UpdateDescriptionAsync("Test Description");
        var desc = await service.GetDescriptionAsync();

        Assert.Equal("Test Description", desc);

        await service.UpdateDescriptionAsync("New Description");
        desc = await service.GetDescriptionAsync();

        Assert.Equal("New Description", desc);
    }
}