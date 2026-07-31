import { EmployeeRepository } from "../repositories/employee.repository.js";
import { CompanyRepository } from "../../company/repositories/company.respository.js";
import { CreateEmployeeDto } from "../dto/create-employee.dto.js";
import { UpdateEmployeeDto } from "../dto/update-employee.dto.js";
import bcrypt from "bcrypt";

export class EmployeeService{
    constructor(
        private readonly employeeRepository: EmployeeRepository,
        private readonly companyRepo: CompanyRepository
    ) { };

    async create(companySlug: string, data: CreateEmployeeDto) {
        const company = await this.companyRepo.findBySlug(companySlug)
        if (!company) {
            throw new Error("Company not found!");
        }
        const existingEmployee = await this.employeeRepository.findByEmail(data.email);
        if (existingEmployee) {
            throw new Error("Employee with this email already exists!")
        }
        const password = data.password;
        if (!password) {
            throw new Error("Password is required");
        }
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const totalEmployees = await this.employeeRepository.count(company._id);
        data.password = hashedPassword;
        return this.employeeRepository.create({
            ...data,
            employeeCode: `EMP${String(totalEmployees).padStart(6, "0")}`,
            companyId: company._id 
        });
    }
    async getById(id: string) {
        const employee = await this.employeeRepository.findById(id);
        if (!employee) {
            throw new Error("Employee with this id does not exists!");
        }
        return employee;
    }
    async getByEmail(email: string) {
        const employee = await this.employeeRepository.findByEmail(email);
        if (!employee) {
            throw new Error("Employee with this email does not exists!");
        }
        return employee;
    }

    async getByEmployeeCode(companySlug: string, employeeCode: string) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company) {
            throw new Error("Company does not exists!")
        }
        const employee = await this.employeeRepository.findByEmployeeCode(company._id, employeeCode);
        if (!employee) {
            throw new Error("Employee with this Employee Code does not exists!");
        }
        return employee;
    }

    async getAll(companySlug:string) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company) {
            throw new Error("Company does not exists!")
        }
        const employees = await this.employeeRepository.findAll(company._id);
        if (!employees) {
            throw new Error("Employees do not exists!");
        }
        return employees;
    }
    async update(companySlug: string, empCode: string, data: UpdateEmployeeDto) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company) {
            throw new Error("Company does not exists!")
        }
        const employee = await this.employeeRepository.findByEmployeeCode(company._id, empCode);
        if (!employee) {
            throw new Error("Employee does not exists")
        }
        const password = data?.password;
        if(password){
            const hashedPassword = await bcrypt.hash(password, 10);
            data.password = hashedPassword;
        }
        return this.employeeRepository.update(company._id, empCode, data);
    }
    async delete(companySlug: string, empCode: string) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company) {
            throw new Error("Company does not exists!")
        }
        const employee = await this.employeeRepository.findByEmployeeCode(company._id, empCode);
        if (!employee) {
            throw new Error("Employee does not exists");
        }
        return this.employeeRepository.softDelete(company._id, empCode);
    }
    async countEmployees(companySlug: string) {
        const company = await this.companyRepo.findBySlug(companySlug);
        if (!company) {
            throw new Error("Company does not exists!")
        }
        return this.employeeRepository.count(company._id);
    }
}