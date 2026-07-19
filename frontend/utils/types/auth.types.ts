export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  groups: string[];
  department: string;
  designation: string;
  salary: string;
  joiningDate: string;
  employeeCode: string;
  permissions: string[];
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
    sucess: true;
    message: string;
    data: Record<string, string>
    employee: Record<string, string>
}