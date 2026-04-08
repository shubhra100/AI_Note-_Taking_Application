import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotesService } from '../../services/notes';

@Component({
  selector: 'app-note-editor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './note-editor.html',
})
export class NoteEditorComponent {
  notesService = inject(NotesService);

  @Input() note: any = { title: '', content: '', labels: [] };
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  labelInput = '';
  today = new Date();

  addLabel() {
    if (this.labelInput && !this.note.labels.includes(this.labelInput)) {
      this.note.labels.push(this.labelInput);
      this.labelInput = '';
    }
  }

  removeLabel(label: string) {
    this.note.labels = this.note.labels.filter((l: string) => l !== label);
  }

  save() {
    if (this.note.id) {
      this.notesService.updateNote(this.note.id, this.note).subscribe(() => this.saved.emit());
    } else {
      this.notesService.createNote(this.note).subscribe(() => this.saved.emit());
    }
  }

  cancel() {
    this.cancelled.emit();
  }
}
