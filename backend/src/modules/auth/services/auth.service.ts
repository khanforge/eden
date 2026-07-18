import bcrypt from "bcrypt";

import { EmployeeRepository } from "@modules/employee/repositories/employee.repository.js";
import type { LoginDto } from "../dto/login.dto.js";
import { generateAccessToken } from "../utils/jwt.js";

export class AuthService {
    constructor(
        private readonly employeeRepisitory: EmployeeRepository
    ) { }
    async login(data: LoginDto) {
        const employee = await this.employeeRepisitory.findByEmail(
            data.email,
            true
        )
        if (!employee) {
            throw new Error("Invalid email of password!");
        }
        const isPasswordValid = await bcrypt.compare(
            data.password,
            employee.password
        );
        if (!isPasswordValid) {
            throw new Error("Invalid email of password!")
        }

        await this.employeeRepisitory.updateLastLogin(employee.employeeCode);
       
        const token = generateAccessToken({
            employeeCode: employee.employeeCode,
            email: employee.email
        })

        return {
            employee,
            token
        }
    }
}