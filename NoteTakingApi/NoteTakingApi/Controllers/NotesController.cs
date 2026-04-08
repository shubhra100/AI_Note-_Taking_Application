using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using NoteTakingApi.Data;
using NoteTakingApi.Models;
using System.Security.Claims;

namespace NoteTakingApi.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class NotesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public NotesController(AppDbContext context)
        {
            _context = context;
        }

        private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "0");

        [HttpGet]
        public async Task<IActionResult> GetNotes()
        {
            var notes = await _context.Notes
                .Where(n => n.UserId == UserId)
                .Include(n => n.NoteLabels)
                .ThenInclude(nl => nl.Label)
                .OrderByDescending(n => n.LastEditedAt)
                .Select(n => new NoteDto
                {
                    Id = n.Id,
                    Title = n.Title,
                    Content = n.Content,
                    CreatedAt = n.CreatedAt,
                    LastEditedAt = n.LastEditedAt,
                    Summary = n.Summary,
                    Labels = n.NoteLabels.Select(nl => nl.Label!.Name).ToList()
                })
                .ToListAsync();

            return Ok(notes);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetNote(int id)
        {
            var note = await _context.Notes
                .Where(n => n.UserId == UserId && n.Id == id)
                .Include(n => n.NoteLabels)
                .ThenInclude(nl => nl.Label)
                .FirstOrDefaultAsync();

            if (note == null) return NotFound();

            return Ok(new NoteDto
            {
                Id = note.Id,
                Title = note.Title,
                Content = note.Content,
                CreatedAt = note.CreatedAt,
                LastEditedAt = note.LastEditedAt,
                Summary = note.Summary,
                Labels = note.NoteLabels.Select(nl => nl.Label!.Name).ToList()
            });
        }

        [HttpPost]
        public async Task<IActionResult> CreateNote(NoteCreateDto request)
        {
            var note = new Note
            {
                Title = request.Title,
                Content = request.Content,
                UserId = UserId,
                CreatedAt = DateTime.UtcNow,
                LastEditedAt = DateTime.UtcNow
            };

            _context.Notes.Add(note);
            await _context.SaveChangesAsync();

            if (request.Labels?.Any() == true)
            {
                await ManageLabels(note.Id, request.Labels);
            }

            return CreatedAtAction(nameof(GetNote), new { id = note.Id }, note);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateNote(int id, NoteCreateDto request)
        {
            var note = await _context.Notes.FirstOrDefaultAsync(n => n.Id == id && n.UserId == UserId);
            if (note == null) return NotFound();

            note.Title = request.Title;
            note.Content = request.Content;
            note.LastEditedAt = DateTime.UtcNow;

            await ManageLabels(id, request.Labels ?? new List<string>());
            await _context.SaveChangesAsync();

            return Ok(note);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteNote(int id)
        {
            var note = await _context.Notes.FirstOrDefaultAsync(n => n.Id == id && n.UserId == UserId);
            if (note == null) return NotFound();

            _context.Notes.Remove(note);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpPost("{id}/summarize")]
        public async Task<IActionResult> SummarizeNote(int id)
        {
            var note = await _context.Notes.FirstOrDefaultAsync(n => n.Id == id && n.UserId == UserId);
            if (note == null) return NotFound();

            // Mock AI Summarization
            var contentLines = note.Content.Split(new[] { '.', '\n' }, StringSplitOptions.RemoveEmptyEntries);
            note.Summary = contentLines.Length > 0 ? contentLines[0] + "..." : "Empty note.";
            
            await _context.SaveChangesAsync();
            return Ok(new { summary = note.Summary });
        }

        private async Task ManageLabels(int noteId, List<string> labelNames)
        {
            var existingNoteLabels = _context.NoteLabels.Where(nl => nl.NoteId == noteId);
            _context.NoteLabels.RemoveRange(existingNoteLabels);

            foreach (var name in labelNames)
            {
                var label = await _context.Labels.FirstOrDefaultAsync(l => l.Name == name);
                if (label == null)
                {
                    label = new Label { Name = name };
                    _context.Labels.Add(label);
                    await _context.SaveChangesAsync();
                }

                _context.NoteLabels.Add(new NoteLabel { NoteId = noteId, LabelId = label.Id });
            }
            await _context.SaveChangesAsync();
        }
    }

    public class NoteDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public DateTime LastEditedAt { get; set; }
        public string? Summary { get; set; }
        public List<string> Labels { get; set; } = new List<string>();
    }

    public class NoteCreateDto
    {
        public string Title { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
        public List<string> Labels { get; set; } = new List<string>();
    }
}
