import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student';
import { AdminService } from '../../services/admin';
import { Course, Department, Student } from '../../models/student';
import { Admin } from '../../models/admin';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { StudentEditForm } from '../student-edit-form/student-edit-form';
import { AdminEditFormComponent } from '../admin-edit-form/admin-edit-form';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.html',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, StudentEditForm, AdminEditFormComponent],
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboard implements OnInit {
  students: Student[] = [];
  filteredStudents: Student[] = [];
  searchTerm = '';
  searchType = 'name';
  isLoading = false;
  errorMessage = '';

  adminProfile: Admin | null = null;

  selectedStudent: Student | null = null;
  isEditModalOpen = false;
  isAddModalOpen = false;
  isProfileModalOpen = false;

  constructor(
    private studentService: StudentService,
    private adminService: AdminService
  ) {}

  ngOnInit(): void {
    this.loadAllStudents();
    this.loadAdminProfile();
  }

  loadAllStudents(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.studentService.getAllStudents().subscribe({
      next: (students: Student[]) => {
        this.students = [...students];
        this.filteredStudents = [...students];
        setTimeout(() => (this.isLoading = false), 300);
      },
      error: () => {
        this.errorMessage = 'Failed to load students';
        this.isLoading = false;
      }
    });
  }

  loadAdminProfile(): void {
    const adminId = Number(localStorage.getItem('userId')); // ✅ fixed
    if (!adminId) return;

    this.adminService.getAdminById(adminId).subscribe({
      next: (admin: Admin) => (this.adminProfile = admin),
      error: () => (this.errorMessage = 'Failed to load admin profile')
    });
  }

  // ---------- Admin Profile ----------
  openProfileModal(): void {
    this.isProfileModalOpen = true;
  }
  closeProfileModal(): void {
    this.isProfileModalOpen = false;
  }
  updateProfile(updated: Admin): void {
    if (!this.adminProfile || !this.adminProfile.id) return;

    this.adminService.updateAdmin(this.adminProfile.id, updated).subscribe({
      next: (admin: Admin) => {
        this.adminProfile = admin;
        this.closeProfileModal();
        alert('✅ Profile updated successfully');
      },
      error: () => (this.errorMessage = 'Failed to update admin profile')
    });
  }

  // ---------- Student CRUD ----------
  openAddModal(): void {
    this.selectedStudent = this.getEmptyStudent('STUDENT');
    this.isAddModalOpen = true;
  }
  closeAddModal(): void {
    this.isAddModalOpen = false;
    this.selectedStudent = null;
  }
  addStudent(newStudent: Student): void {
    newStudent.role = 'STUDENT';
    this.studentService.registerStudent(newStudent).subscribe({
      next: (student) => {
        this.students.push(student);
        this.filteredStudents = [...this.students];
        this.closeAddModal();
      },
      error: () => (this.errorMessage = 'Failed to add student')
    });
  }

  openEditModal(student: Student): void {
    this.selectedStudent = { ...student };
    this.isEditModalOpen = true;
  }
  closeEditModal(): void {
    this.isEditModalOpen = false;
    this.selectedStudent = null;
  }
  updateStudent(updated: Student): void {
    this.studentService.updateStudent(updated).subscribe({
      next: (student) => {
        const index = this.students.findIndex(s => s.id === student.id);
        if (index !== -1) this.students[index] = student;
        this.filteredStudents = [...this.students];
        this.closeEditModal();
      },
      error: () => (this.errorMessage = 'Failed to update student')
    });
  }
  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          this.students = this.students.filter(s => s.id !== id);
          this.filteredStudents = [...this.students];
        },
        error: () => (this.errorMessage = 'Failed to delete student')
      });
    }
  }

  // ---------- Search ----------
  search(): void {
    if (!this.searchTerm.trim()) {
      this.filteredStudents = this.students;
      return;
    }
    if (this.searchType === 'name') {
      this.studentService.searchByName(this.searchTerm).subscribe({
        next: (students) => (this.filteredStudents = students),
        error: () => (this.errorMessage = 'Search failed')
      });
    } else if (this.searchType === 'rollNumber') {
      const rollNumber = parseInt(this.searchTerm);
      if (!isNaN(rollNumber)) {
        this.studentService.searchByRollNumber(rollNumber).subscribe({
          next: (student) => (this.filteredStudents = student ? [student] : []),
          error: () => (this.errorMessage = 'Search failed')
        });
      }
    }
  }
  clearSearch(): void {
    this.searchTerm = '';
    this.filteredStudents = this.students;
  }

  private getEmptyStudent(role: 'STUDENT' | 'ADMIN'): Student {
    return {
      rollNumber: 0,
      name: '',
      email: '',
      phone: '',
      password: '',
      course: Course.BTECH,
      department: Department.CSE,
      role
    };
  }
}
