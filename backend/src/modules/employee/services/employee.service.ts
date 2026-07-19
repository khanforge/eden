import { EmployeeRepository } from "../repositories/employee.repository.js";
import { CreateEmployeeDto } from "../dto/create-employee.dto.js";
import { UpdateEmployeeDto } from "../dto/update-employee.dto.js";
import bcrypt from "bcrypt";

export class EmployeeService{
    constructor(
        private readonly employeeRepository: EmployeeRepository
    ) { }

    async create(data: CreateEmployeeDto) {
        const existingEmployee = await this.employeeRepository.findByEmail(data.email);
        if (existingEmployee) {
            throw new Error("Employee with this email already exists!")
        }
        const password = data.password;
        if (!password) {
            throw new Error("Password is required");
        }
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const totalEmployees = await this.employeeRepository.count();
        data.password = hashedPassword;
        return this.employeeRepository.create({
            ...data,
            employeeCode: `EMP${String(totalEmployees).padStart(6,"0")}`,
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

    async getByEmployeeCode(employeeCode: string) {
        const employee = await this.employeeRepository.findByEmployeeCode(employeeCode);
        if (!employee) {
            throw new Error("Employee with this Employee Code does not exists!");
        }
        return employee;
    }

    async getAll() {
        const employees = await this.employeeRepository.findAll();
        if (!employees) {
            throw new Error("Employees do not exists!");
        }
        return employees;
    }
    async update(empCode:string, data: UpdateEmployeeDto) {
        const employee = await this.employeeRepository.findByEmployeeCode(empCode);
        if (!employee) {
            throw new Error("Employee does not exists")
        }
        const password = data?.password || employee.password;
        if(data?.password){
            const hashedPassword = await bcrypt.hash(password, 10);
            data.password = hashedPassword;
        }
        return this.employeeRepository.update(empCode, data);
    }
    async delete(empCode: string) {
        const employee = await this.employeeRepository.findByEmployeeCode(empCode);
        if (!employee) {
            throw new Error("Employee does not exists");
        }
        return this.employeeRepository.softDelete(empCode);
    }
    async countEmployees() {
        return this.employeeRepository.count();
    }
}