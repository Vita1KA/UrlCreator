using UrlShortener.DTOs;

namespace TestInforce.Services.Interfaces
{
    public interface IShortUrlService
    {
        Task<IEnumerable<ShortUrlDto>> GetAllAsync();
        Task<ShortUrlDto?> GetByIdAsync(Guid id);
        Task<ShortUrlDto?> FindByOriginalUrlAsync(string originalUrl);
        Task<ShortUrlDto> CreateAsync(string originalUrl, string userId);
        Task DeleteAsync(Guid id);
    }
}