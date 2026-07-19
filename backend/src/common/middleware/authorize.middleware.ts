import { NextFunction, Request, Response } from "express";

export const authorize = (permissionCode:string) => (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const employee = req.user;
    if (!employee) {
        throw new Error("Unauthorized");
    }

    const hasPermission = employee.groups.some(group => {
        return group.name == 'Super Admin' || group.permissions.some(permission => {
            return permission.code == permissionCode
        })
    });

    if (!hasPermission) {
        return res.status(403).json({
            success: false,
            message: "You do not have permission!"
        })
    }
    next();
    return;
} 