# Smart Academic ERP — Complete Frontend

A responsive React + Vite frontend for a university ERP with dedicated Student, Faculty and Administrator workspaces. The frontend includes role-based navigation, dashboard views, profile management, reusable data tables, CRUD forms, search/filtering, CSV export, notifications, light/dark theme, and API service adapters.

## 1. Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm 9+
- VS Code (recommended)
- Optional Spring Boot REST API at `http://localhost:8080/api`

## 2. Run the frontend
1. Extract this ZIP.
2. Open the `smart-academic-erp-frontend` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Copy `.env.example` to `.env` (Windows: `copy .env.example .env`).
6. Keep `VITE_USE_MOCK_DATA=true` to run the frontend independently.
7. Run `npm run dev` and open the URL shown by Vite (normally `http://localhost:5173`).
8. For a production build, run `npm run build`.

## 3. Demo login
Choose a role on the sign-in page and use any non-empty password while mock mode is enabled.
- Student: `student@university.edu`
- Faculty: `faculty@university.edu`
- Admin: `admin@university.edu`

The mock records are saved in browser localStorage. Use browser dev tools → Application → Local Storage to inspect them. Clearing the site's local storage resets the demo data.

## 4. Included modules
### Student
Overview, profile, attendance, timetable, assignments, examinations, results, fee management, library, study materials, announcements.

### Faculty
Overview, profile, my classes, student records, class attendance, assignments, marks & evaluation, timetable, announcements, leave requests, student requests.

### Admin
Overview, profile, student management, faculty management, departments, courses, subjects, attendance, class attendance, assignments, timetable, examinations, results, fee management, library, study materials, announcements, leave requests, reports & analytics, system settings.

All module pages use reusable field definitions in `src/config/modules.js`. In mock mode, add/edit/delete operations work against localStorage; students have read-only access. CSV export downloads the currently filtered records.

## 5. Connect to Spring Boot
Set in `.env`:
```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_USE_MOCK_DATA=false
```
The API adapter in `src/services/dataService.js` expects these REST conventions:
- `POST /auth/login` → `{ user: {..., role: 'STUDENT|FACULTY|ADMIN'}, token: '...' }`
- `POST /auth/forgot-password`
- `GET /{student|faculty|admin}/dashboard`
- `GET /{role}/{module}`
- `POST /{role}/{module}`
- `PUT /{role}/{module}/{id}`
- `DELETE /{role}/{module}/{id}`

The module path is the route slug (for example `/admin/students`, `/faculty/class-attendance`, `/student/assignments`). Adapt `dataService.js` if your backend uses different endpoint names or response envelopes. The backend must enforce authentication, authorization, validation and data ownership; hiding a frontend menu is not a security boundary.

## 6. Project structure
```text
src/
  components/WorkspaceLayout.jsx
  config/modules.js
  context/{AuthContext,ThemeContext,ToastContext}.jsx
  pages/{Login,ForgotPassword,Dashboard,ModulePage,Profile,NotFound}.jsx
  services/{api,authService,dataService,seedData,stats}.js
  styles/index.css
  App.jsx
  main.jsx
```

## 7. Important scope notes
This ZIP is a complete frontend-side implementation with a functional local demo mode and REST integration adapter. It does not include the Java/Spring Boot backend, MySQL schema, real payment gateway, real email/SMS delivery, actual file storage, or production authentication. Those must be implemented and tested in the backend and infrastructure. Dashboard figures in demo mode are sample data, not live university data.
