using System.Threading.Tasks;

namespace TestInforce.Services.Interfaces
{
    public interface IAboutService
    {
        Task<string> GetDescriptionAsync();
        Task UpdateDescriptionAsync(string description);
    }
}