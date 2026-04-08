using System.ComponentModel.DataAnnotations;

namespace NoteTakingApi.Models
{
    public class Note
    {
        public int Id { get; set; }
        [Required]
        public string Title { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime LastEditedAt { get; set; } = DateTime.UtcNow;
        
        public int UserId { get; set; }
        public User? User { get; set; }

        public List<NoteLabel> NoteLabels { get; set; } = new List<NoteLabel>();
        public string? Summary { get; set; }
    }
}
