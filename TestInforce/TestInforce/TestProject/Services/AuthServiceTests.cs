using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using Moq;
using TestInforce.Models;
using TestInforce.Services;

public class AuthServiceTests
{
    private readonly Mock<UserManager<ApplicationUser>> _userManagerMock;
    private readonly Mock<IConfiguration> _configMock;

    public AuthServiceTests()
    {
        var store = new Mock<IUserStore<ApplicationUser>>();
        _userManagerMock = new Mock<UserManager<ApplicationUser>>(
            store.Object, null, null, null, null, null, null, null, null);

        _configMock = new Mock<IConfiguration>();
        _configMock.Setup(c => c["JwtSettings:Secret"]).Returns("TestSecretegtrhdjtyjtyrybyubbyuk1bkyukubk4bkbkukubkukb5777b7k7k7kbk234567890");
        _configMock.Setup(c => c["JwtSettings:Issuer"]).Returns("TestIssuerbykykbyrtvunurnhuvprtgiupvgpirhpigrpiubgvjthythjtyjyjrt");
        _configMock.Setup(c => c["JwtSettings:Audience"]).Returns("TestAudiencecoihrhniuhnrtghciputrhcgpimtrhpgchtrmcgiutrhcg");
        _configMock.Setup(c => c["JwtSettings:ExpirationMinutes"]).Returns("60"); 
    }

    [Fact]
    public async Task LoginAsync_WithValidCredentials_ReturnsToken()
    {
        var user = new ApplicationUser { Id = "1", Email = "test@test.com" };

        _userManagerMock.Setup(x => x.FindByEmailAsync("test@test.com")).ReturnsAsync(user);
        _userManagerMock.Setup(x => x.CheckPasswordAsync(user, "password")).ReturnsAsync(true);
        _userManagerMock.Setup(x => x.GetRolesAsync(user)).ReturnsAsync(new[] { "Admin" });

        var service = new AuthService(_userManagerMock.Object, _configMock.Object);
        var token = await service.LoginAsync("test@test.com", "password");

        Assert.NotNull(token);
        Assert.Contains("eyJ", token); 
    }

    [Fact]
    public async Task LoginAsync_WithInvalidCredentials_ThrowsException()
    {
        _userManagerMock.Setup(x => x.FindByEmailAsync("wrong@test.com")).ReturnsAsync((ApplicationUser)null);

        var service = new AuthService(_userManagerMock.Object, _configMock.Object);

        await Assert.ThrowsAsync<Exception>(() => service.LoginAsync("wrong@test.com", "password"));
    }
}