import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotesService } from '../../services/notes';
import { AuthService } from '../../services/auth';
import { NoteEditorComponent } from '../note-editor/note-editor';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NoteEditorComponent],
  templateUrl: './dashboard.html',
})
export class DashboardComponent implements OnInit {
  notesService = inject(NotesService);
  authService = inject(AuthService);

  notes: any[] = [];
  filteredNotes: any[] = [];
  selectedNote: any = null;
  isEditing = false;
  searchQuery = '';
  selectedLabel = 'All';

  ngOnInit() {
    this.loadNotes();
  }

  loadNotes() {
    this.notesService.getNotes().subscribe({
      next: (notes) => {
        this.notes = notes;
        this.applyFilter();
      },
      error: (err) => {
        console.error('Error loading notes', err);
        if (err.status === 401) {
          this.authService.logout();
        }
      }
    });
  }

  applyFilter() {
    this.filteredNotes = this.notes.filter(n => {
      const matchesSearch = n.title.toLowerCase().includes(this.searchQuery.toLowerCase()) || 
                           n.content.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesLabel = this.selectedLabel === 'All' || n.labels.includes(this.selectedLabel);
      return matchesSearch && matchesLabel;
    });
  }

  get allLabels(): string[] {
    const labels = new Set<string>();
    this.notes.forEach(n => {
      if (n.labels) {
        n.labels.forEach((l: string) => labels.add(l));
      }
    });
    return ['All', ...Array.from(labels)];
  }

  createNewNote() {
    this.selectedNote = { title: '', content: '', labels: [] };
    this.isEditing = true;
  }

  editNote(note: any) {
    this.selectedNote = { ...note };
    this.isEditing = true;
  }

  deleteNote(id: number) {
    if (confirm('Are you sure you want to delete this note?')) {
      this.notesService.deleteNote(id).subscribe(() => this.loadNotes());
    }
  }

  summarizeNote(id: number) {
    this.notesService.summarizeNote(id).subscribe(() => this.loadNotes());
  }

  onNoteSaved() {
    this.isEditing = false;
    this.selectedNote = null;
    this.loadNotes();
  }

  onCancel() {
    this.isEditing = false;
    this.selectedNote = null;
  }

  logout() {
    this.authService.logout();
  }
}
