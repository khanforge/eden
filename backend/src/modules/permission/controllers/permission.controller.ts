import { Request, Response } from "express";
import { PermissionServices } from "../services/permission.services.js";

interface PerissionParams {
    code: string,
    companySlug: string
}

export class PermissionController {
    constructor(
        private readonly service: PermissionServices
    ) { }
    async create(req: Request, res: Response) {
        const companySlug = req.params.companySlug;
        const permission = await this.service.create(companySlug as string, req.body);
        return res.status(201).json(permission);
    }
    async getAll(req: Request, res: Response) {
        const companySlug = req.params.companySlug;
        const permissions = await this.service.getAll(companySlug as string);
        return res.status(200).json(permissions);
    }
    async getByCode(req: Request<PerissionParams>, res: Response) {
        const companySlug = req.params.companySlug;
        const permission = await this.service.getByCode(companySlug, req.params.code);
        return res.status(200).json(permission);
    }
    async update(req: Request<PerissionParams>, res: Response) {
        const companySlug = req.params.companySlug;
        const permission = await this.service.update(companySlug, req.params.code, req.body);
        return res.status(200).json(permission);
    }
    async delete(req: Request<PerissionParams>, res: Response) {
        const companySlug = req.params.companySlug;
        await this.service.delete(companySlug, req.params.code);
        return res.status(200).json({
            message: "Permission Deleted Successfully"
        })
    }
}
