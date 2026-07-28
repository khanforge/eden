import { EmployeeService } from "../services/employee.service.js";
import { Request, Response } from "express";

interface EmployeeParams{
    empCode: string;
    companySlug: string;
}

export class EmployeeController{
    constructor(
        private readonly employeeService: EmployeeService
    ) { }

    async create(req: Request, res: Response) {
        const companySlug = req.params.companySlug;
        const employee = await this.employeeService.create(companySlug as string, req.body);
        return res.status(200).json(employee);
    }

    async getAll(req: Request, res: Response) {
        const companySlug = req.params.companySlug;
        const employees = await this.employeeService.getAll(companySlug as string);
        return res.status(200).json({
            success: true,
            message: "employee fetch successfully",
            data: employees
        });
    }

    async getByEmployeeCode(req: Request<EmployeeParams>, res: Response) {
        const companySlug = req.params.companySlug;
        const employee = await this.employeeService.getByEmployeeCode(companySlug, req.params.empCode);
        return res.status(200).json(employee);
    }
    async getByEmail(req: Request, res: Response) {
        const employee = await this.employeeService.getByEmail(req.body.email);
        return res.status(200).json(employee);
    }
    async update(req: Request<EmployeeParams>, res: Response) {
        const companySlug = req.params.companySlug;
        const employee = await this.employeeService.update(companySlug, req.params.empCode, req.body);
        return res.status(200).json(employee);
    }
    async delete(req: Request<EmployeeParams>, res: Response) {
        const companySlug = req.params.companySlug;
        await this.employeeService.delete(companySlug, req.params.empCode);
        return res.status(200).json({
            message: "Deleted Employee Successfully;"
        })
    }
} 