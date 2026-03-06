namespace UrlShortener.DTOs;

public class ShortUrlDto
{
    public Guid Id { get; set; }

    public string OriginalUrl { get; set; } = null!;
    public string ShortCode { get; set; } = null!;

    public string CreatedByEmail { get; set; } = null!;

    public DateTime CreatedDate { get; set; }
}