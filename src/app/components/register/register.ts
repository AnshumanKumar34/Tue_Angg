import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student';
import { AdminService } from '../../services/admin';
import { Course, Department } from '../../models/student';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  styleUrls: ['./register.css']
})
export class Register {
  registerForm: FormGroup;
  userType: string = '';
  errorMessage: string = '';
  successMessage: string = ''; // ✅ use this for success
  isLoading: boolean = false;

  courses = Object.values(Course);
  departments = Object.values(Department);

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private adminService: AdminService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rollNumber: [''],
      course: [''],
      department: ['']
    });
  }

  selectUserType(type: string): void {
    this.userType = type;
    this.updateFormValidators();
  }

  private updateFormValidators(): void {
    const rollNumberControl = this.registerForm.get('rollNumber');
    const courseControl = this.registerForm.get('course');
    const departmentControl = this.registerForm.get('department');

    if (this.userType === 'student') {
      rollNumberControl?.setValidators([Validators.required]);
      courseControl?.setValidators([Validators.required]);
      departmentControl?.setValidators([Validators.required]);
    } else {
      rollNumberControl?.clearValidators();
      courseControl?.clearValidators();
      departmentControl?.clearValidators();
    }

    rollNumberControl?.updateValueAndValidity();
    courseControl?.updateValueAndValidity();
    departmentControl?.updateValueAndValidity();
  }

  onSubmit(): void {
    if (!this.registerForm.valid || !this.userType) return;

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formData = this.registerForm.value;

    const handleSuccess = (msg: string) => {
      this.isLoading = false;
      this.successMessage = msg;

      setTimeout(() => {
        this.router.navigate(['/']);
      }, 2000);
    };

    const handleError = (error: any) => {
      this.isLoading = false;
      this.errorMessage = error.error || 'Registration failed. Please try again.';
    };

    if (this.userType === 'student') {
      this.studentService.registerStudent(formData).subscribe({
        next: () => handleSuccess('Student registered successfully! Redirecting to home...'),
        error: handleError
      });
    } else if (this.userType === 'admin') {
      this.adminService.registerAdmin(formData).subscribe({
        next: () => handleSuccess('Admin registered successfully! Redirecting to home...'),
        error: handleError
      });
    }
  }

  goBack(): void {
    this.userType = '';
    this.registerForm.reset();
    this.errorMessage = '';
    this.successMessage = '';
  }

  
}
