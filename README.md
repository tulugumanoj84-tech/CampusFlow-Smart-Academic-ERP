# CampusFlow – Smart Academic ERP

CampusFlow is a Smart Academic Enterprise Resource Planning (ERP) application designed to manage university academic operations through a centralized web platform. It provides separate role-based interfaces for students, faculty, and administrators, with a React frontend and a Spring Boot backend connected to a MySQL database.

## Key Features

- Role-based authentication for Student, Faculty, and Admin users.
- JWT-based authentication and Spring Security.
- Separate dashboards for students, faculty, and administrators.
- Student registration and login.
- REST API integration between frontend and backend.
- MySQL database integration using Spring Data JPA.
- Backend support for user profiles and academic module records.
- Administrative management of academic records.

## Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- Spring Security
- REST APIs
- Maven
- JWT Authentication

### Database
- MySQL

### Development Tools
- Visual Studio Code
- IntelliJ IDEA
- MySQL Workbench
- Git and GitHub

## Project Structure

```text
CampusFlow-Smart-Academic-ERP/
│
├── smart-academic-erp-frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── smart-academic-erp-backend/
│   ├── src/
│   ├── database/
│   │   └── Screenshots/
│   ├── pom.xml
│   └── ...
│
├── .gitignore
└── README.md
```

## Application Screenshots

### Login Page
![CampusFlow Login](smart-academic-erp-backend/database/Screenshots/Login.png)

### Registration Page
![CampusFlow Registration](smart-academic-erp-backend/database/Screenshots/Register_page.png)

### Admin Dashboard
![Admin Dashboard](smart-academic-erp-backend/database/Screenshots/Admin_Dashboard.png)

### Faculty Dashboard
![Faculty Dashboard](smart-academic-erp-backend/database/Screenshots/faculty_DashBoard.png)

### Student Dashboard
![Student Dashboard](smart-academic-erp-backend/database/Screenshots/Student_Dashboard.png)

## Prerequisites

Install the following before running the project:

- Java 17 or later
- Maven 3.8 or later
- Node.js and npm
- MySQL 8 or later
- Git

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/tulugumanoj84-tech/CampusFlow-Smart-Academic-ERP.git
cd CampusFlow-Smart-Academic-ERP
```

### 2. Database Configuration

Make sure your MySQL server is running.

The backend uses the database named:

```text
smart_academic_erp
```

Configure the database connection using the environment variables described below. The default JDBC URL is configured to create the database if it does not already exist.

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd smart-academic-erp-backend
```

Configure the following environment variables before starting the application:

| Variable | Purpose |
|---|---|
| `DB_URL` | MySQL JDBC connection URL |
| `DB_USER` | MySQL username |
| `DB_PASSWORD` | MySQL password |
| `JWT_SECRET` | Secret used for JWT authentication |
| `FRONTEND_ORIGIN` | Allowed frontend origin |

Example configuration for a local development environment:

```text
DB_URL=jdbc:mysql://localhost:3306/smart_academic_erp?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
DB_USER=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_strong_secret_key
FRONTEND_ORIGIN=http://localhost:5173
```

Do not commit real passwords or JWT secrets to GitHub.

Start the backend:

```bash
mvn spring-boot:run
```

The backend will run at:

```text
http://localhost:8081
```

### 4. Frontend Setup

Open a new terminal and navigate to the frontend directory from the project root:

```bash
cd smart-academic-erp-frontend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory with:

```text
VITE_API_BASE_URL=http://localhost:8081/api
VITE_USE_MOCK_DATA=false
```

Start the frontend development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## API Overview

The backend exposes REST APIs for authentication, user profile operations, dashboards, and academic module records.

Some authentication endpoints include:

- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`

The frontend communicates with the backend through the configured API base URL.

## Project Notes

- Dashboard visualizations that are not connected to backend data may still use frontend sample data.
- Some profile functionality may use browser local storage rather than backend persistence.
- The backend includes module-record functionality for managing academic records.
- This project is intended as an academic and development project. Additional security, testing, and production-readiness work would be required before deployment in a real university environment.

## Author

**Tulugu Manoj Kumar**

