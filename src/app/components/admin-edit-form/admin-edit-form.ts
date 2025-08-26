import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-admin-edit-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-edit-form.html',
  styleUrls: ['./admin-edit-form.css']
})
export class AdminEditFormComponent implements OnChanges {
  @Input() admin: any;   // admin data passed from dashboard
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  adminForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.adminForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['admin'] && this.admin) {
      this.adminForm.patchValue(this.admin);
    }
  }

  onSubmit(): void {
    if (this.adminForm.valid) {
      this.save.emit(this.adminForm.value);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
