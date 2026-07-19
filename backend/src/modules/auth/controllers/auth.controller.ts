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
        const employee = req.user;

        if (!employee)
            return res.status(400).json({
                success: false,
                message: "User not logged in!"
            })
        

        const { groups, ...employeeData } = employee;

        const permissions = new Set(
            groups.flatMap(group => {
                const permissions = group?.permissions;
                return permissions.map((perm) => perm.code)
            })
        )

        return res.status(200).json({
            ...employeeData,
            permissions: Array.from(permissions),
            groups: groups.map(group => group.name)
        });
    }
}