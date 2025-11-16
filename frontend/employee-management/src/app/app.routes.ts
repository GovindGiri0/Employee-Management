import { Routes, provideRouter } from '@angular/router';
// ✅ Import all Components
import { AddEmployeeComponent } from './components/add-employee/add-employee.component';
import { EditEmployeeComponent } from './components/edit-employee/edit-employee.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
// ✅ Define routes
export const routes: Routes = [
 { path: '', component: EmployeeListComponent }, // Default: Employee List
 { path: 'add', component: AddEmployeeComponent }, // Add Employee
 { path: 'edit/:id', component: EditEmployeeComponent }, // Edit Employee
 { path: '**', redirectTo: '' } // Fallback route
];
// ✅ Export router provider (used in main.ts)
export const appRouter = [
 provideRouter(routes)
];
