Student-Course Management System (Spring Boot + Angular + MSSQL)

Project Overview
- Frontend: Angular
- Backend: Spring Boot
- Database: MSSQL
- Features:
  - Add, update, delete, and list students
  - Add and list courses
  - Enroll students in courses
  - View enrolled courses for a student

Setup Instructions

Database Setup (MSSQL)

1. Open SQL Server Management Studio (SSMS).

2. Create a database named System2.

3. Hibernate will automatically create the tables (students, courses, enrollments) when the backend starts.

Backend
1. Navigate to the backend directory.

	```bash
	cd backend/system2

2. Open src/main/resources/application.properties and update the MSSQL credentials.

3. Run the application. Use the VS Code "Run" button.

Frontend
1. Navigate to the frontend directory.

	cd frontend

2. Install dependencies.

	npm install

3. Start the development server.

	ng serve

4. Open browser at http://localhost:4200/

Technologies Used

-Angular, TypeScript, Bootstrap
-Java, Spring Boot, Spring Data JPA
-Microsoft SQL Server (MSSQL)
-API RESTful Web Services