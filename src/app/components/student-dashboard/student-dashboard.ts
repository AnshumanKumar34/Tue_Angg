import { Component, OnInit } from '@angular/core'; 
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentService } from '../../services/student';
import { AuthService } from '../../services/auth';
import { Student } from '../../models/student';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  styleUrls: ['./student-dashboard.css']
})
export class StudentDashboard implements OnInit {
  student: Student | null = null;
  editForm: FormGroup;
  isEditing = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private studentService: StudentService,
    private authService: AuthService,
    private fb: FormBuilder
  ) {
    this.editForm = this.fb.group({
      rollNumber: [{ value: '', disabled: true }],
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      course: [{ value: '', disabled: true }],
      department: [{ value: '', disabled: true }],
      email: [{ value: '', disabled: true }]
    });
  }

  ngOnInit(): void {
    console.log("🟢 StudentDashboard initialized");
    this.loadStudentProfile();
  }

  loadStudentProfile(): void {
    this.isLoading = true;
    const currentUser = this.authService.getCurrentUser();
    console.log("👤 Current user from AuthService:", currentUser);

    if (currentUser && currentUser.email) {
      const decodedEmail = currentUser.email;
      console.log("📡 About to call API with email:", decodedEmail);

      this.studentService.getStudentByEmail(decodedEmail).subscribe({
        next: (student: Student) => {   // ✅ typed
          console.log("✅ Student profile response:", student);
          this.student = student;
          this.editForm.patchValue(student);
          this.isLoading = false;
        },
        error: (error: any) => {       // ✅ typed
          this.errorMessage = 'Failed to load profile';
          this.isLoading = false;
          console.error('❌ Error loading profile:', error);
        }
      });
    } else {
      this.errorMessage = 'No logged-in user found';
      this.isLoading = false;
    }
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    if (!this.isEditing && this.student) {
      this.editForm.patchValue(this.student);
    }
  }

  onSubmit(): void {
    if (this.editForm.valid && this.student) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      const formData = this.editForm.getRawValue();
      const updatedStudent: Student = {
        ...this.student,
        name: formData.name,
        phone: formData.phone
      };

      this.studentService.updateStudent(updatedStudent).subscribe({
        next: (student: Student) => {   // ✅ typed
          this.student = student;
          this.isEditing = false;
          this.isLoading = false;
          this.successMessage = 'Profile updated successfully!';
          setTimeout(() => (this.successMessage = ''), 3000);
        },
        error: (error: any) => {        // ✅ typed
          this.errorMessage = 'Failed to update profile';
          this.isLoading = false;
          console.error('❌ Update error:', error);
        }
      });
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    if (this.student) {
      this.editForm.patchValue(this.student);
    }
  }
}
