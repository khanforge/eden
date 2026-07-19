# Eden EMS - Employee Management System (https://eden-b26l.vercel.app)

A full-stack Employee Management System (EMS) built with **Node.js, Express, TypeScript, MongoDB, React, and Next.js**. The application provides secure authentication, role-based access control (RBAC), employee management, group & permission management, and a modern dashboard.


---

# Features

## Authentication

- JWT based authentication
- Secure password hashing using bcrypt
- Protected API routes
- Current user endpoint (`/auth/me`)
- Last login tracking

---

## Employee Management

- Create employee
- Update employee
- Delete employee
- View employee details
- List employees
- Automatic Employee Code generation
- Employee status management
- Manager assignment
- Department information

---

## Role Based Access Control (RBAC)

Instead of assigning permissions directly to users:

```
Employee
      ↓
 Groups (Roles)
      ↓
 Permissions
```

### Permission Examples

- employee.create
- employee.view
- employee.update
- employee.delete

- group.create
- group.view
- group.update
- group.delete

- permission.create
- permission.view
- permission.update
- permission.delete

---

## Group Management

- Create groups
- Edit groups
- Delete groups
- Assign permissions to groups
- Assign groups to employees

Example Groups

- Super Admin
- HR Manager
- HR Executive
- Employee

---

## Permission Management

- Create permission
- Update permission
- Delete permission
- View permissions

---

## Dashboard

- Login
- Employee Dashboard
- Employee Details
- Employee Creation
- Group Assignment
- Permission Management
- Responsive Layout

---

# Tech Stack

## Backend

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcrypt
- Zod

## Frontend

- Next.js
- React
- TypeScript
- TailwindCSS
- React Query
- Axios

---

# Project Structure

```
backend/
│
├── src/
│   ├── app/
│   ├── common/
│   ├── config/
│   ├── modules/
│   │
│   ├── auth/
│   ├── employee/
│   ├── group/
│   └── permission/
│
└── Scripts/


frontend/
│
├── app/
├── components/
├── hooks/
├── services/
├── types/
└── utils/
```

---

# Authentication Flow

```
Login
   │
   ▼
JWT Token
   │
   ▼
Authenticate Middleware
   │
   ▼
Load Employee
   │
   ▼
Populate Groups
   │
   ▼
Populate Permissions
   │
   ▼
Authorize Middleware
```

---

# API Modules

### Authentication

```
POST   /auth/login
GET    /auth/me
```

### Employees

```
GET     /employees
GET     /employees/:employeeCode
POST    /employees
PATCH   /employees/:employeeCode
DELETE  /employees/:employeeCode
PATCH   /employees/:employeeCode/groups
```

### Groups

```
GET
POST
PATCH
DELETE
```

### Permissions

```
GET
POST
PATCH
DELETE
```

---

# Authorization

Every protected endpoint uses:

```
authenticate
```

followed by

```
authorize(permissionCode)
```

Example

```ts
router.post(
    "/",
    authenticate,
    authorize("employee.create"),
    controller.create
);
```

---

# Environment Variables

Backend `.env`

```env
PORT=5001

MONGO_URI=your_mongodb_connection_string

JWT_ACCESS_SECRET=your_secret

JWT_REFRESH_SECRET=your_secret
```

---

# Installation

## Backend

```bash
cd backend

npm install

npm run dev
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# Build

Backend

```bash
npm run build
```

Frontend

```bash
npm run build
```

---

# Future Improvements

- Refresh Token Authentication
- Email Verification
- Forgot Password
- Profile Image Upload
- Audit Logs
- Activity Timeline
- Pagination
- Filtering
- Search
- Sorting
- Soft Delete
- Employee Leave Management
- Attendance Module
- Payroll Module
- Department Module
- Organization Hierarchy Visualization
- Notifications
- Dashboard Analytics
- Unit Testing
- Docker Support
- CI/CD Pipeline

---

# License

This project is built for learning, portfolio, and demonstration purposes.
