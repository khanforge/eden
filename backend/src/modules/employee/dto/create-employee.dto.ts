import { EmployeeStatus } from "../interfaces/employee.interface.js";

export interface CreateEmployeeDto {
  firstName: string;
  lastName: string;

  employeeCode: string;

  email: string;
  password: string;
  phone: string;

  departmentId: string;

  designation: string;

  salary: number;

  joiningDate: Date;

  status?: EmployeeStatus;

  managerId?: string;

  profileImage?: string;

  groups?: string[];
}

// export interface CreateDepartmentDto{
//   name : string,
//   code : string,
//   description?: string,
// }