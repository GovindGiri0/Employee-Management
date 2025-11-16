import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeFormComponent } from '../employee-form/employee-form.component';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [CommonModule, EmployeeFormComponent],
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css']
})
export class AddEmployeeComponent {

  constructor(
    private empService: EmployeeService,
    private router: Router
  ) {}

  onFormSubmit(newEmployee: Employee): void {
    const empData = { ...newEmployee };

    this.empService.addEmployee(empData).subscribe({
      next: () => {
        alert('Employee added successfully!');
        this.router.navigate(['/']); // 🔥 Correct Route
      },
      error: (err) => {
        console.error('Error adding employee:', err);
        alert('Failed to add employee!');
      }
    });
  }
}
