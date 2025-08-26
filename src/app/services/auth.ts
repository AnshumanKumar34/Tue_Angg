import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth'; 
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  constructor(private http: HttpClient) {
    const savedUser = localStorage.getItem('currentUser');
    const parsed: User | null = savedUser ? JSON.parse(savedUser) : null;

    this.currentUserSubject = new BehaviorSubject<User | null>(
      parsed && parsed.token ? parsed : null
    );

    this.currentUser = this.currentUserSubject.asObservable();
  }

  // ✅ login request
  login(email: string, password: string): Observable<User> {
  return this.http.post<any>(`${this.apiUrl}/login`, { email, password })
    .pipe(
      map(response => {
        console.log("🔍 Raw login response from backend:", response);

        if (!response || !response.token || response.token === 'null') {
          throw new Error('Invalid login response: missing or null token');
        }

        const user: User = {
          email: response.email,
          role: (response.role || '').replace('ROLE_', '') as 'STUDENT' | 'ADMIN',
          token: response.token
        };

        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUserSubject.next(user);

        console.log("✅ Login successful, token stored:", user.token);

        return user;
      }),
      catchError(err => {
        let errorMsg = err?.error?.message || err?.error || err?.message || 'Login failed';
        console.error("❌ Login error:", errorMsg);
        return throwError(() => new Error(errorMsg));
      })
    );
}


  // ✅ logout clears local storage
  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    console.log("🚪 User logged out, token removed");
  }

  // ✅ Getters
  getCurrentUser(): User | null {
  const savedUser = localStorage.getItem('currentUser');
  return savedUser ? JSON.parse(savedUser) : null;
}


  getCurrentRole(): 'STUDENT' | 'ADMIN' | null {
    const role = this.currentUserSubject.value?.role;
    if (role === 'STUDENT' || role === 'ADMIN') return role;
    return null;
  }

  isLoggedIn(): boolean {
    return !!this.currentUserSubject.value?.token;
  }

  isAdmin(): boolean {
    return this.currentUserSubject.value?.role === 'ADMIN';
  }

  isStudent(): boolean {
    return this.currentUserSubject.value?.role === 'STUDENT';
  }
}
