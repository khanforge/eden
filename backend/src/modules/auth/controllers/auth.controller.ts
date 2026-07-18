import { Request, Response } from "express";
import { AuthService } from "../services/auth.service.js";
import { verifyAccessToken } from "../utils/jwt.js";
import { EmployeeRepository } from "@modules/employee/repositories/employee.repository.js";

const employeeRepository = new EmployeeRepository();

export class AuthController {
    constructor(
        private readonly authService: AuthService
    ) { };
    async login(req: Request, res: Response): Promise<void> {
        const result = await this.authService.login(req.body);
        res.status(200).json({
            success: true,
            message: "Login Successfull",
            data: result
        });
    }

    async logout(_req: Request, res: Response) {
        res.status(200).json({
            success: true,
            message: "Logout Scuccessfull"
        })
    }
    async me(req: Request, res: Response) {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(400).json({
                status: false,
                message: "Authentication Required!"
            })
        }

        const token = authHeader.split(" ")[1];
        const payload = verifyAccessToken(token) as {
            employeeCode: string,
            email: string
        }
        const employee = await employeeRepository.findByEmployeeCode(payload.employeeCode);
        console.log(employee);
        if (!employee)
            return res.status(400).json({
                success: false,
                message: "User not logged in!"
            })
        return res.status(200).json(employee);
    }
}