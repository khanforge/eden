import { Request, Response } from "express";
import { AuthService } from "../services/auth.service.js";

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
}