import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatSnackBarModule],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'position', 'department', 'salary', 'actions'];
  dataSource: Employee[] = [];

  constructor(
    private empService: EmployeeService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.empService.getEmployees().subscribe({
      next: (data) => {
        this.dataSource = data;
      },
      error: (err) => {
        console.error('Error loading employees:', err);
        this.snackBar.open('Failed to load employee list', 'Close', { duration: 3000 });
      }
    });
  }

  addEmployee() {
    this.router.navigate(['/add']);
  }

  editEmployee(emp: Employee) {
    this.router.navigate(['/edit', emp.id]);
  }

  deleteEmployee(id: number) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.empService.deleteEmployee(id).subscribe({
        next: () => {
          this.snackBar.open('Employee deleted!', 'Close', { duration: 3000 });
          this.loadEmployees();
        },
        error: (err) => {
          console.error('Error deleting employee:', err);
          this.snackBar.open('Failed to delete employee', 'Close', { duration: 3000 });
        }
      });
    }
  }
}
