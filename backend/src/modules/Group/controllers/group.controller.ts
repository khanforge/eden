import { Request, Response } from "express";

import { GroupService } from "../services/group.service.js";

interface empParams{
    empCode: string
}
interface groupParams{
    id: string
}

export class GroupController{
    constructor(
        private readonly service: GroupService
    ) { }

    async create(req: Request, res: Response) {
        const group = await this.service.create(req.body);
        return res.status(200).json(group);
    }

    async getAll(_req: Request, res: Response) {
        const groups = await this.service.getAll();
        return res.status(200).json(groups);
    }

    async getById(req: Request<groupParams>, res: Response) {
        const group = await this.service.getById(req.params.id);

        return res.status(200).json(group);
    }

    async assignGroups(req: Request<empParams>, res: Response) {
        const employee = await this.service.assignGroups(
            req.params.empCode,
            req.body.groupIds
        );

        res.status(200).json(employee);
    }
}