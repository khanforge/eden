import { EmployeeStatus } from "../interfaces/employee.interface.js";
import { Types } from "mongoose";

export interface CreateEmployeeDto {
  firstName: string;
  lastName: string;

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

export interface CreateEmployeeData extends CreateEmployeeDto{
  employeeCode: string;
  companyId: Types.ObjectId;
}

// export interface CreateDepartmentDto{
//   name : string,
//   code : string,
//   description?: string,
// }