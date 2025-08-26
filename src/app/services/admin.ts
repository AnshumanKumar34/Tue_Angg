import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Admin } from '../models/admin';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:8080/api/admin'; // AdminController base URL

  constructor(private http: HttpClient) {}

  // Register admin (AuthController)
  registerAdmin(admin: Admin): Observable<Admin> {
    return this.http.post<Admin>(`http://localhost:8080/api/auth/register/admin`, admin);
  }

  // Get admin profile by ID
  getAdminById(id: number): Observable<Admin> {
    return this.http.get<Admin>(`${this.apiUrl}/${id}`);
  }

  // Update admin profile
  updateAdmin(id: number, admin: Admin): Observable<Admin> {
    return this.http.put<Admin>(`${this.apiUrl}/${id}`, admin);
  }
}

