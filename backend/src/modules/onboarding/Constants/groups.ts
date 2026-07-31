import { PERMISSIONS } from "./permissions.js";

export const GROUPS = [
    {
        name: "Super Admin",
        description: "Complete system access",
        permissionCode: PERMISSIONS.map(permission => permission.code)
    },
    {
        name: "HR Manager",
        description: "HR management access",
        permissionCode: [
            "employee.view",
            "employee.create",
            "employee.update",
            "employee.delete",
            "employee.assign-group",
            "group.view",
            "permission.view",
            "dashboard.view"
          ]  
    },
    {
        name: "HR Executive",
        description: "HR Executive access",
        permissionCode: [
            "employee.view",
            "employee.create",
            "employee.update",
          ]  
    },
    {
        name: "Employee",
        description: "Basic employee access",
        permissionCode: [
            "employee.view",
        ]
    },
]
