import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "@modules/auth/utils/jwt.js";
import { EmployeeRepository } from "@modules/employee/repositories/employee.repository.js";
import { AuthenticatedUser } from "@modules/employee/interfaces/authenticated-user.interface.js";

const employeeRepository = new EmployeeRepository();

export async function authenticate(req: Request, res: Response, next: NextFunction){
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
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
        if (!employee) {
            return res.status(200).json({
                success: false,
                message: "Username not found!"
            })
        }
        const employeeObject = employee!.toObject();

        req.user = employeeObject as AuthenticatedUser;
        
        next();

    } catch {
        return res.status(401).json({
            status: false,
            message: "Invalid or expired Token."
        })
    }
}