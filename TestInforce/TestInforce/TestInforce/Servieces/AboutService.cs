using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using TestInforce.Data;
using TestInforce.Services.Interfaces;
using TestInforce.Models;

namespace TestInforce.Services
{
    public class AboutService : IAboutService
    {
        private readonly AppDbContext _context;

        public AboutService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<string> GetDescriptionAsync()
        {
            var about = await _context.About.FirstOrDefaultAsync();
            return about?.Description ?? "No description yet.";
        }

        public async Task UpdateDescriptionAsync(string description)
        {
            if (string.IsNullOrWhiteSpace(description))
                throw new ArgumentException("Description cannot be empty");

            var about = await _context.About.FirstOrDefaultAsync();
            if (about == null)
            {
                about = new About
                {
                    Id = Guid.NewGuid(),
                    Description = description,
                    UpdatedAt = DateTime.UtcNow
                };
                _context.About.Add(about);
            }
            else
            {
                about.Description = description;
                about.UpdatedAt = DateTime.UtcNow;
                _context.About.Update(about);
            }

            await _context.SaveChangesAsync();
        }
    }
}