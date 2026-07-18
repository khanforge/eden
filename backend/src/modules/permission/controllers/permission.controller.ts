import { Request, Response } from "express";

import { PermissionServices } from "../services/permission.services.js";

interface PerissionParams {
    code: string
}

export class PermissionController {
    constructor(
        private readonly service: PermissionServices
    ) { }
    async create(req: Request, res: Response) {
        const permission = await this.service.create(req.body);
        return res.status(201).json(permission);
    }
    async getAll(_req: Request, res: Response) {
        console.log("inside permissions controller");
        const permissions = await this.service.getAll();
        return res.status(200).json(permissions);
    }
    async getByCode(req: Request<PerissionParams>, res: Response) {
        const permission = await this.service.getByCode(req.params.code);
        return res.status(200).json(permission);
    }
    async update(req: Request<PerissionParams>, res: Response) {
        const permission = await this.service.update(req.params.code, req.body);
        return res.status(200).json(permission);
    }
    async delete(req: Request<PerissionParams>, res: Response) {
        await this.service.delete(req.params.code);
        return res.status(200).json({
            message: "Permission Deleted Successfully"
        })
    }
}
