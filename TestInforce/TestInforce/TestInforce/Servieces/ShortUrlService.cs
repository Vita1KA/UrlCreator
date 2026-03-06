using Microsoft.EntityFrameworkCore;
using TestInforce.Data;
using TestInforce.Helpers;
using TestInforce.Models;
using TestInforce.Models.DTOs;
using TestInforce.Services.Interfaces;
using UrlShortener.DTOs;
using UrlShortener.Models;

namespace TestInforce.Services
{
    public class ShortUrlService : IShortUrlService
    {
        private readonly AppDbContext _context;

        public ShortUrlService(AppDbContext context) => _context = context;

        public async Task<IEnumerable<ShortUrlDto>> GetAllAsync()
        {
            return await _context.ShortUrls
                .Include(x => x.CreatedBy)
                .Select(x => MapToDto(x))
                .ToListAsync();
        }

        public async Task<ShortUrlDto?> GetByIdAsync(Guid id)
        {
            var url = await _context.ShortUrls.Include(x => x.CreatedBy)
                .FirstOrDefaultAsync(x => x.Id == id);
            return url is null ? null : MapToDto(url);
        }

        public async Task<ShortUrlDto?> FindByOriginalUrlAsync(string originalUrl)
        {
            var url = await _context.ShortUrls.Include(x => x.CreatedBy)
                .FirstOrDefaultAsync(x => x.OriginalUrl == originalUrl);
            return url is null ? null : MapToDto(url);
        }

        public async Task<ShortUrlDto> CreateAsync(string originalUrl, string userId)
        {
            // Перевірка на дублікати
            if (await _context.ShortUrls.AnyAsync(x => x.OriginalUrl == originalUrl))
                throw new InvalidOperationException("URL already exists");

            var shortUrl = new ShortUrl
            {
                Id = Guid.NewGuid(),
                OriginalUrl = originalUrl,
                ShortCode = ShortCodeGenerator.Generate(),
                CreatedById = userId,
                CreatedDate = DateTime.UtcNow
            };

            _context.ShortUrls.Add(shortUrl);
            await _context.SaveChangesAsync();

            return MapToDto(shortUrl);
        }

        public async Task DeleteAsync(Guid id)
        {
            var entity = await _context.ShortUrls.FindAsync(id);
            if (entity != null)
            {
                _context.ShortUrls.Remove(entity);
                await _context.SaveChangesAsync();
            }
        }

        private static ShortUrlDto MapToDto(ShortUrl entity) =>
            new()
            {
                Id = entity.Id,
                OriginalUrl = entity.OriginalUrl,
                ShortCode = entity.ShortCode,
                CreatedByEmail = entity.CreatedBy?.Email ?? "",
                CreatedDate = entity.CreatedDate
            };
    }
}