export const PERMISSIONS = [
    // Dashboard
    {name: "View Dashboard", code:"dashboard.view", module: "dashboard"},
    // Employee
    { name: "View Employees", code: "employee.view", module: "employee" },
    { name: "Create Employee", code: "employee.create", module: "employee" },
    { name: "Update Employee", code: "employee.update", module: "employee" },
    { name: "Delete Employee", code: "employee.delete", module: "employee" },
  
    // Groups
    { name: "View Groups", code: "group.view", module: "group" },
    { name: "Create Group", code: "group.create", module: "group" },
    { name: "Update Group", code: "group.update", module: "group" },
    { name: "Delete Group", code: "group.delete", module: "group" },
  
    // Permissions
    { name: "View Permissions", code: "permission.view", module: "permission" },
    { name: "Create Permission", code: "permission.create", module: "permission" },
    { name: "Update Permission", code: "permission.update", module: "permission" },
    { name: "Delete Permission", code: "permission.delete", module: "permission" },
  
    // Employee Groups
    {
      name: "Assign Groups",
      code: "employee.assign-group",
      module: "employee",
    },
  ];