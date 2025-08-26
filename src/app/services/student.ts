import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiUrl = 'http://localhost:8080/api/students';

  constructor(private http: HttpClient) {}

  getStudentByEmail(email: string): Observable<Student> {
    return this.http.get<Student>(`${this.apiUrl}/email/${encodeURIComponent(email)}`);
  }

  registerStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(`${this.apiUrl}/register`, student);
  }

  updateStudent(student: Student): Observable<Student> {
    return this.http.put<Student>(`${this.apiUrl}/update`, student);
  }

  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>('http://localhost:8080/api/admin/all');
  }

  searchByName(name: string): Observable<Student[]> {
    return this.http.get<Student[]>(`http://localhost:8080/api/admin/search/name?name=${name}`);
  }

  searchByRollNumber(rollNumber: number): Observable<Student> {
    return this.http.get<Student>(`http://localhost:8080/api/admin/search/roll?rollNumber=${rollNumber}`);
  }

  deleteStudent(id: number): Observable<string> {
  return this.http.delete(`http://localhost:8080/api/admin/delete/${id}`, { responseType: 'text' });
}

}
