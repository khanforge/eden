export type EmployeeStatus = "ACTIVE" | "INACTIVE";

export interface Employee {
    _id: string;
    employeeCode: string;
    firstName: string;
    lastName: string;
    joiningDate: string;
    email: string;
    designation: string;
    department: string;
    status: EmployeeStatus;
    groups: string[];
    createdAt: string;
    phone: string;
    salary: number
}

export interface EmployeeListParams {
  page: number;
  limit: number;
  search?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface CreateEmployeePayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
  salary: number;
  joiningDate: string;
  status: EmployeeStatus;
  password?: string;
}

export type UpdateEmployeePayload = Partial<CreateEmployeePayload>;

export interface AssignGroupsPayload {
  groupIds: string[];
}