using Microsoft.AspNetCore.Identity;
using UrlShortener.Models;

namespace TestInforce.Models;

public class ApplicationUser : IdentityUser
{
    public string? FirstName { get; set; }

    public string? LastName { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public bool IsActive { get; set; } = true;

    // Навігація
    public ICollection<ShortUrl> ShortUrls { get; set; } = new List<ShortUrl>();
}