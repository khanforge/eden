import { NextFunction, Request, Response } from "express";

export const errorMiddelware = (
    err: any,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    return res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Something went wrong"
    });
}