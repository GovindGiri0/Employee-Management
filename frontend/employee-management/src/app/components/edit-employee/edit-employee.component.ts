import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeFormComponent } from '../employee-form/employee-form.component';

@Component({
  selector: 'app-edit-employee',
  standalone: true,
  imports: [CommonModule, EmployeeFormComponent],
  templateUrl: './edit-employee.component.html',
  styleUrls: ['./edit-employee.component.css']
})
export class EditEmployeeComponent implements OnInit {
  
  employee: Employee | null = null;
  isLoading = true; // 🔥 To avoid null errors in template

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.employeeService.getEmployee(id).subscribe({
      next: (emp) => {
        this.employee = emp;
        this.isLoading = false;
      },
      error: () => {
        alert('Employee not found!');
        this.router.navigate(['/']); // 🔥 Correct route
      }
    });
  }

  onFormSubmit(updatedEmp: Employee): void {
    if (!this.employee) return;

    const finalData: Employee = { ...updatedEmp, id: this.employee.id };

    this.employeeService.updateEmployee(finalData.id!, finalData).subscribe({
      next: () => {
        alert('Employee updated successfully!');
        this.router.navigate(['/']); // 🔥 Correct route
      },
      error: () => {
        alert('Error updating employee!');
      }
    });
  }
}
