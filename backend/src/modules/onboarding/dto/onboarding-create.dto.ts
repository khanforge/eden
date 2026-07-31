import { CreateEmployeeDto } from "../../employee/dto/create-employee.dto.js";
import { CompanyCreateDto } from "../../company/dto/company-create.dto.js";

export interface onboardingDto{
    employeeData: CreateEmployeeDto;
    companyData: CompanyCreateDto;
}