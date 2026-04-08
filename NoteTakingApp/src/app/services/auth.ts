import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private apiUrl = 'http://localhost:5182/api/auth';

  private tokenSubject = new BehaviorSubject<string | null>(localStorage.getItem('token'));
  token$ = this.tokenSubject.asObservable();

  register(user: any) {
    return this.http.post<any>(`${this.apiUrl}/register`, user).pipe(
      tap(res => this.setToken(res.token))
    );
  }

  login(user: any) {
    return this.http.post<any>(`${this.apiUrl}/login`, user).pipe(
      tap(res => this.setToken(res.token))
    );
  }

  logout() {
    localStorage.removeItem('token');
    this.tokenSubject.next(null);
    this.router.navigate(['/login']);
  }

  validateToken() {
    // We use the notes API as a weightless verification call
    return this.http.get<any[]>('http://localhost:5182/api/notes');
  }

  private setToken(token: string) {
    localStorage.setItem('token', token);
    this.tokenSubject.next(token);
  }

  get isLoggedIn() {
    return !!this.tokenSubject.value;
  }

  get userId() {
    const token = this.tokenSubject.value;
    if (!token) return null;
    const decoded: any = jwtDecode(token);
    return decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
  }
}
