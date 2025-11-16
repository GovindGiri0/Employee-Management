# Employee-Management
A simple **Employee CRUD Application** built using:
- **Angular 18** – Frontend UI
- **.NET Core Web API** – Backend REST Services
- **SQL Server Management Studio 20** – Database Management

- ## Features
- - Add New Employee
- Get All Employees
- Update Employee Details
- Delete Employee Record
- Full CRUD operations with API integration

##  Tech Stack
| Layer | Technology |
|------|------------|
| Frontend | Angular 18 |
| Backend | .NET Core Web API |
| Database | SQL Server (SSMS 20) |
| Tools | VS Code, SQL Server Express |

## 🔗 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/employees | Get list of employees |
| GET | /api/employees/{id} | Get specific employee |
| POST | /api/employees | Add employee |
| PUT | /api/employees/{id} | Edit employee |
| DELETE | /api/employees/{id} | Remove employee |

cd frontend
npm install
ng serve -o


---

## Database Setup

1. Create a new SQL database  
2. Run table script for `Employees` table  
3. Update **appsettings.json** with your SQL connection string

---

##  Run Locally

### Backend:
```bash
cd backend
dotnet run


