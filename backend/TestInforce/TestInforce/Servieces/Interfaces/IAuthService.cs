namespace TestInforce.Services.Interfaces;

public interface IAuthService
{
    Task<string> LoginAsync(string email, string password);
    Task<bool> RegisterAdminAsync(string email, string password, string firstName, string lastName);
}