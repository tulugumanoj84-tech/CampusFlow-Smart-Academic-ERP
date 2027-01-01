# Smart Academic ERP – Spring Boot Backend

Backend matched to the supplied React/Vite frontend's Axios contract.

## Requirements
- Java 17+
- Maven 3.8+
- MySQL 8+
- VS Code with Extension Pack for Java (or IntelliJ IDEA)

## 1. Create the database
Open MySQL Workbench and run `database/smart_academic_erp.sql`.

## 2. Configure database credentials
Edit `src/main/resources/application.properties`, or set environment variables:
- `DB_URL` (default `jdbc:mysql://localhost:3306/smart_academic_erp?...`)
- `DB_USER` (default `root`)
- `DB_PASSWORD` (your MySQL password)
- `JWT_SECRET` (change this to a random secret of at least 32 bytes before deployment)
- `FRONTEND_ORIGIN` (default `http://localhost:5173`)

## 3. Start backend
Open this folder in VS Code. In its terminal, run:

```powershell
mvn spring-boot:run
```

The API runs at `http://localhost:8080`.

First startup creates tables and inserts demo users and initial module records.

## 4. Demo login accounts
All three accounts use the password `demo123`:

| Role | Email |
|---|---|
| STUDENT | student@university.edu |
| FACULTY | faculty@university.edu |
| ADMIN | admin@university.edu |

Use the exact role email and password on the existing React login page.

## 5. Connect the existing frontend
In the frontend project folder, edit `.env`:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_USE_MOCK_DATA=false
```

Stop and restart Vite after changing `.env`:

```powershell
npm run dev
```

Keep the backend and frontend terminals running separately.

## 6. API routes supported
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `GET /api/profile`
- `PUT /api/profile`
- `GET /api/{student|faculty|admin}/dashboard`
- `GET /api/{role}/{module}`
- `POST /api/{role}/{module}`
- `PUT /api/{role}/{module}/{id}`
- `DELETE /api/{role}/{module}/{id}`

Supported module identifiers are the exact identifiers in the React app's `src/config/modules.js`. Role/module access is checked server-side. Responses for module list routes are JSON arrays, and every row contains `id`.

## 7. Password reset (local development)
`POST /api/auth/forgot-password` always returns a generic response. If the email exists, a one-time reset token is printed in the backend console. Copy it and send:

```json
{
  "token": "TOKEN_FROM_BACKEND_CONSOLE",
  "newPassword": "your-new-password"
}
```

to `POST /api/auth/reset-password`.

This is a secure token-hash / 30-minute expiry flow for local testing. Configure a real SMTP provider and send the reset link before production. The supplied React ForgotPassword screen currently has no new-password screen, so reset completion can be tested with Postman.

## 8. Important scope notes
- This project provides working authentication, JWT authorization, persistence, role/module CRUD, demo records, and profile endpoints.
- The existing frontend's dashboard visualizations still use `src/services/stats.js` hardcoded data; the backend dashboard endpoint exists, but that page needs a small frontend integration change to display live database statistics.
- The existing frontend profile form currently saves to localStorage; the `/api/profile` endpoint is available, but its React page must be connected to it to persist profile edits.
- Module records are stored as JSON payloads in `module_records` to preserve the current configuration-driven frontend's varying field names. User accounts and password-reset tokens are relational entities. This is a practical compatibility layer, not a fully normalized academic schema for every domain entity.
- Admin-created student/faculty rows in the generic module CRUD are ERP directory records; they do not automatically create login accounts in `users`.
- Student fee records cannot be marked paid by direct CRUD. A real payment gateway and verified payment callback are required for real payments.
- File uploads, email delivery, real payment processing, timetable conflict detection, full audit trail, advanced reporting, and domain-specific transactional workflows are not implemented in this starter backend. Do not deploy it as a production university system without those controls and security review.

## Troubleshooting
- `Access denied for user`: correct `DB_USER` / `DB_PASSWORD`.
- `Communications link failure`: ensure MySQL Server is running.
- `Unknown database`: execute the SQL file or retain `createDatabaseIfNotExist=true`.
- `Port 8080 already in use`: stop the other process or change `server.port`.
- `401`: log in again; JWT is stored by the existing frontend Axios interceptor.
- `403`: the signed-in role is not permitted to access that module or action.



## Application Screenshots

### Login Page
![CampusFlow Login](Screenshots/Login.png)

### Registration Page
![CampusFlow Registration](Screenshots/Register_page.png)

### Admin Dashboard
![Admin Dashboard](Screenshots/Admin_Dashboard.png)

### Faculty Dashboard
![Faculty Dashboard](Screenshots/faculty_DashBoard.png)

### Student Dashboard
![Student Dashboard](Screenshots/Student_Dashboard.png)