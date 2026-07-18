import { NextFunction, Request, Response } from "express";

export const authorize = (permissionCode:string) => async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const employee = req.user;
    if (!employee) {
        throw new Error("Unauthorized");
    }


    const hasPermission = employee.groups.some(group => {
        return group.permissions.some(permission => {
            return permission.code == permissionCode
        })
    });
    console.log(hasPermission);
    if (!hasPermission) {
        return res.status(200).json({
            success: false,
            message: "Forbidden"
        })
    }
    next();
} 