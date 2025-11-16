import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent implements OnInit, OnChanges {

  @Input() employeeData: Employee | null = null;
  @Output() formSubmit = new EventEmitter<Employee>();

  employeeForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.buildForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['employeeData'] && !changes['employeeData'].firstChange) {
      this.patchForm();
    }
  }

  buildForm(): void {
    this.employeeForm = this.fb.group({
      name: [this.employeeData?.name || '', Validators.required],
      position: [this.employeeData?.position || '', Validators.required],
      department: [this.employeeData?.department || '', Validators.required],
      salary: [this.employeeData?.salary || 0, [Validators.required, Validators.min(1000)]]
    });
  }

  patchForm(): void {
    if (this.employeeData) {
      this.employeeForm.patchValue({
        name: this.employeeData.name,
        position: this.employeeData.position,
        department: this.employeeData.department,
        salary: this.employeeData.salary
      });
    }
  }

  onSubmit(): void {
    if (this.employeeForm.valid) {
      this.formSubmit.emit(this.employeeForm.value);
    } else {
      this.employeeForm.markAllAsTouched();
    }
  }
}
