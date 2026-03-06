using System;
using System.ComponentModel.DataAnnotations;

namespace TestInforce.Models
{
    public class About
    {
        [Key]
        public Guid Id { get; set; }

        [Required]
        public string Description { get; set; } = null!;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}