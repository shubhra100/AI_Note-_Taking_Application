using System.ComponentModel.DataAnnotations;

namespace NoteTakingApi.Models
{
    public class Label
    {
        public int Id { get; set; }
        [Required]
        public string Name { get; set; } = string.Empty;
        public List<NoteLabel> NoteLabels { get; set; } = new List<NoteLabel>();
    }
}
