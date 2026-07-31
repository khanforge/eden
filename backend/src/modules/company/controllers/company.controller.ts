import { CompanyService } from "../services/company.services.js";
import { Request, Response } from "express";

export class CompanyController{
    constructor(
        private readonly companyService: CompanyService,
    ) { };

    async create(req: Request, res: Response) {
        const data = req.body;
        const company = await this.companyService.create(data);
        return res.status(201).json({
            success: true,
            message: "Company Created Successfull!",
            data: company
        })
    }

    async update(req: Request, res: Response) {
        const data = req.body;
        const slug = req.params.slug as string;
        if (data.slug) {
            return res.status(400).json({
                success: false,
                message: "Company slug can not be changed."
            })
        }
        const company = await this.companyService.update(slug as string, data);
        return res.status(200).json({
            success: true,
            message: "Company data update successfully.",
            data: company
        })
    }
}