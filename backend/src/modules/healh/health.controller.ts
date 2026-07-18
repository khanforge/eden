import type { Request, Response } from "express";

export const HealthCheck = (
    _req: Request,
    res: Response
):Response => {
    return res.status(200).json({
        status: true,
        message: "Eden Api is running 🏃"
    })
}