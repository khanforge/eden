import { CreateEmployeeDto } from "./create-employee.dto.js";

export type UpdateEmployeeDto = Partial<CreateEmployeeDto>;
// export type UpdateDepartmentDto = Partial<CreateDepartmentDto>;