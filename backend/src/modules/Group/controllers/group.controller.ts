import { Request, Response } from "express";

import { GroupService } from "../services/group.service.js";

interface empParams{
    empCode: string,
    companySlug: string
}
interface groupParams{
    id: string
}

export class GroupController{
    constructor(
        private readonly service: GroupService
    ) { }

    async create(req: Request, res: Response) {
        const companySlug = req.params.companySlug;
        const group = await this.service.create(companySlug as string, req.body);
        return res.status(200).json(group);
    }

    async getAll(req: Request, res: Response) {
        const companySlug = req.params.companySlug;
        const groups = await this.service.getAll(companySlug as string);
        return res.status(200).json(groups);
    }

    async getById(req: Request<groupParams>, res: Response) {
        const group = await this.service.getById(req.params.id);

        return res.status(200).json(group);
    }

    async assignGroups(req: Request<empParams>, res: Response) {
        const companySlug = req.params.companySlug;
        const employee = await this.service.assignGroups(
            companySlug,
            req.params.empCode,
            req.body.groupIds
        );

        res.status(200).json(employee);
    }
}