using System.ComponentModel.DataAnnotations;

namespace TestInforce.Models.DTOs
{
    public class CreateShortUrlDto
    {
        [Required]
        [Url(ErrorMessage = "Invalid URL format.")]
        public string Url { get; set; } = null!;
    }
}