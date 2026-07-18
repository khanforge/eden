export enum EmployeeStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export interface Employee {
  id: string;

  employeeCode: string;

  firstName: string;
  lastName: string;

  email: string;
  phone: string;

  departmentId: string;
  designation: string;

  salary: number;

  joiningDate: Date;

  status: EmployeeStatus;

  managerId?: string;

  profileImage?: string;

  groups: string[];

  createdAt: Date;
  updatedAt: Date;
}

export interface EmployeeGroup{
    employeeId: string,
    groupIdL: string,
    createdAt: Date
}

