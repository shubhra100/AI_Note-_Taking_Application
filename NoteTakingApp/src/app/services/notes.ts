import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root',
})
export class NotesService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5182/api/notes';

  getNotes() {
    return this.http.get<any[]>(this.apiUrl);
  }

  getNote(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  createNote(note: any) {
    return this.http.post<any>(this.apiUrl, note);
  }

  updateNote(id: number, note: any) {
    return this.http.put<any>(`${this.apiUrl}/${id}`, note);
  }

  deleteNote(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  summarizeNote(id: number) {
    return this.http.post<any>(`${this.apiUrl}/${id}/summarize`, {});
  }
}
