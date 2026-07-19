# Eden EMS — API Documentation

**Base URL:** `{{NEXT_PUBLIC_API_URL}}/api/v1`
**Auth:** JWT Bearer Token (`Authorization: Bearer <token>`)
**Content-Type:** `application/json`

---

## Table of Contents

1. [Authentication](#1-authentication)
2. [Employees](#2-employees)
3. [Groups](#3-groups)
4. [Permissions Reference](#4-permissions-reference)
5. [Common Response Formats](#5-common-response-formats)
6. [Error Format](#6-error-format)

---

## 1. Authentication

### 1.1 Login

```
POST /auth/login
```

**Auth required:** No

**Request Body**

```json
{
  "email": "superadmin@eden.com",
  "password": "SecurePass123!"
}
```

**Response `200`**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "6a5c710e772a51304cc34b7a",
    "employeeCode": "EMP000002",
    "firstName": "parvej",
    "lastName": "khan",
    "email": "superadmin@eden.com",
    "phone": "6387480183",
    "department": "",
    "designation": "associate",
    "salary": 12000,
    "joiningDate": "2025-06-17",
    "permissions": ["dashboard.view", "employee.view", "..."],
    "groups": ["Super Admin"]
  }
}
```

---

### 1.2 Get Current User

```
GET /auth/me
```

**Auth required:** Yes

**Response `200`**

```json
{
  "_id": "6a5c710e772a51304cc34b7a",
  "employeeCode": "EMP000002",
  "firstName": "parvej",
  "lastName": "khan",
  "email": "superadmin@eden.com",
  "phone": "6387480183",
  "department": "",
  "designation": "associate",
  "salary": 12000,
  "joiningDate": "2025-06-17",
  "permissions": [
    "dashboard.view",
    "employee.assign-group",
    "employee.create",
    "employee.delete",
    "employee.update",
    "employee.view",
    "group.view",
    "permission.view"
  ],
  "groups": ["Super Admin"]
}
```

**Notes**
- Used on every protected route load to verify token validity and populate session data.
- Frontend caches this response indefinitely per session (`staleTime: Infinity`) and only refetches on tab focus/reconnect or after login/logout.

---

## 2. Employees

### 2.1 List Employees

```
GET /employees
```

**Auth required:** Yes — `employee.view`

**Query Parameters**

| Param  | Type   | Required | Description                     |
|--------|--------|----------|----------------------------------|
| page   | number | Yes      | Page number, starts at 1         |
| limit  | number | Yes      | Records per page                 |
| search | string | No       | Search by name/email/code        |

**Response `200`**

```json
{
  "data": [
    {
      "id": "6a5c710e772a51304cc34b7a",
      "employeeCode": "EMP000002",
      "firstName": "parvej",
      "lastName": "khan",
      "email": "superadmin@eden.com",
      "phone": "6387480183",
      "designation": "associate",
      "department": "",
      "salary": 12000,
      "joiningDate": "2025-06-17",
      "status": "ACTIVE",
      "groups": ["Super Admin"],
      "createdAt": "2025-06-17T00:00:00.000Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 10
}
```

---

### 2.2 Get Employee by Code

```
GET /employees/:employeeCode
```

**Auth required:** Yes — `employee.view`

**Path Params**

| Param        | Type   | Description             |
|--------------|--------|--------------------------|
| employeeCode | string | Unique employee code (e.g. `EMP000002`) |

**Response `200`** — same shape as a single item in [2.1](#21-list-employees).

---

### 2.3 Create Employee

```
POST /employees
```

**Auth required:** Yes — `employee.create`

**Request Body**

```json
{
  "firstName": "parvej",
  "lastName": "khan",
  "email": "employee@eden.com",
  "password": "SecurePass123!",
  "phone": "6387480183",
  "designation": "associate",
  "department": "Engineering",
  "salary": 12000,
  "joiningDate": "2025-06-17",
  "status": "ACTIVE"
}
```

**Field Notes**

| Field        | Type   | Required | Notes                                  |
|--------------|--------|----------|------------------------------------------|
| firstName    | string | Yes      | Min 2 chars                              |
| lastName     | string | Yes      | Min 2 chars                              |
| email        | string | Yes      | Must be valid email format               |
| password     | string | Yes      | Min 8 chars, upper, lower, number, symbol |
| phone        | string | Yes      | Min 10 digits                            |
| designation  | string | Yes      |                                           |
| department   | string | Yes      |                                           |
| salary       | number | Yes      | Positive number                          |
| joiningDate  | string | Yes      | `YYYY-MM-DD`                             |
| status       | enum   | Yes      | `ACTIVE` \| `INACTIVE`                   |

**Response `201`** — created employee object.

---

### 2.4 Update Employee

```
PATCH /employees/:employeeCode
```

**Auth required:** Yes — `employee.update`

**Request Body** — all fields from [2.3](#23-create-employee), all optional. `password` omitted entirely if not being changed (not sent as empty string).

**Response `200`** — updated employee object.

---

### 2.5 Delete Employee

```
DELETE /employees/:employeeCode
```

**Auth required:** Yes — `employee.delete`

**Response `200`**

```json
{ "success": true }
```

---

### 2.6 Assign Groups to Employee

```
PATCH /employees/:employeeCode/groups
```

**Auth required:** Yes — `employee.assign-group`

**Request Body**

```json
{
  "groupIds": ["6a5c710e772a51304cc34b70"]
}
```

**Response `200`** — updated employee object with new `groups` array.

---

### 2.7 Employee Status Enum

```
ACTIVE
INACTIVE
```

Backend enforces uppercase values via Mongoose schema enum. Frontend must send exactly these values — lowercase (`active`) or capitalized (`Active`) variants are rejected with a validation error.

---

## 3. Groups

### 3.1 List Groups

```
GET /groups
```

**Auth required:** Yes — `group.view`

**Response `200`**

```json
[
  { "id": "6a5c710e772a51304cc34b70", "name": "Super Admin" },
  { "id": "6a5c710e772a51304cc34b71", "name": "HR" }
]
```

**Notes**
- Groups are seeded by the backend team; there is no frontend CRUD for groups.
- Used exclusively to populate the group-assignment checklist on the Employee Detail page.

---

## 4. Permissions Reference

Permissions are seeded strings following a `resource.action` convention. Observed values in use:

| Permission              | Description                          |
|--------------------------|----------------------------------------|
| `dashboard.view`         | Access dashboard home                |
| `employee.view`          | View employee list/detail            |
| `employee.create`        | Create new employee                  |
| `employee.update`        | Edit employee details                |
| `employee.delete`        | Delete employee                      |
| `employee.assign-group`  | Assign/unassign groups on employee   |
| `group.view`              | View group list                      |
| `group.create`            | Create group *(backend only, no UI)* |
| `group.update`            | Update group *(backend only, no UI)* |
| `group.delete`            | Delete group *(backend only, no UI)* |
| `permission.view`         | View permission list                 |
| `permission.create`       | Create permission *(backend only)*   |
| `permission.update`       | Update permission *(backend only)*   |
| `permission.delete`       | Delete permission *(backend only)*   |

**Frontend enforcement:** Sidebar navigation items and action buttons (Add/Edit/Delete Employee, Assign Groups) are conditionally rendered based on the current user's `permissions` array. This is a UX-level gate only — actual authorization is enforced server-side on every request.

---

## 5. Common Response Formats

### Paginated List

```json
{
  "data": [ /* array of records */ ],
  "total": 42,
  "page": 1,
  "limit": 10
}
```

---

## 6. Error Format

```json
{
  "success": false,
  "message": "Employee validation failed: status: `active` is not a valid enum value for path `status`."
}
```

| Status Code | Meaning                                    |
|-------------|----------------------------------------------|
| 400         | Validation error                             |
| 401         | Missing/invalid/expired token — client redirects to `/login` |
| 403         | Authenticated but lacks required permission  |
| 404         | Resource not found                           |
| 500         | Server error                                 |

---

## Appendix: Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:5001/api/v1
```

---

*Last updated to reflect confirmed backend contract as of current sprint. Update this document whenever an endpoint, payload, or enum value changes on the backend.*