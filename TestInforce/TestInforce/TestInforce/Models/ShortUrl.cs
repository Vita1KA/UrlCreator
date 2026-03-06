using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TestInforce.Models;

namespace UrlShortener.Models;

public class ShortUrl
{
    [Key]
    public Guid Id { get; set; }

    [Required]
    [MaxLength(2048)]
    public string OriginalUrl { get; set; } = null!;

    [Required]
    [MaxLength(20)]
    public string ShortCode { get; set; } = null!;

    [Required]
    public string CreatedById { get; set; } = null!;

    [ForeignKey(nameof(CreatedById))]
    public ApplicationUser CreatedBy { get; set; } = null!;

    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
}