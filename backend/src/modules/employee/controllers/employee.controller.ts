import { EmployeeService } from "../services/employee.service.js";
import { Request, Response } from "express";

interface EmployeeParams{
    empCode: string;
}

export class EmployeeController{
    constructor(
        private readonly employeeService: EmployeeService
    ) { }

    async create(req: Request, res: Response) {
        const employee = await this.employeeService.create(req.body);
        return res.status(200).json(employee);
    }

    async getAll(_req: Request, res: Response) {
        const employees = await this.employeeService.getAll();
        return res.status(200).json({
            success: true,
            message: "employee fetch successfully",
            data: employees
        });
    }

    async getByEmployeeCode(req: Request<EmployeeParams>, res: Response) {
        console.log("get employee code ", req.params.empCode);
        const employee = await this.employeeService.getByEmployeeCode(req.params.empCode);
        return res.status(200).json(employee);
    }
    async getByEmail(req: Request, res: Response) {
        const employee = await this.employeeService.getByEmail(req.body.email);
        return res.status(200).json(employee);
    }
    async update(req: Request<EmployeeParams>, res: Response) {
        const employee = await this.employeeService.update(req.params.empCode, req.body);
        return res.status(200).json(employee);
    }
    async delete(req: Request<EmployeeParams>, res: Response) {
        await this.employeeService.delete(req.params.empCode);
        return res.status(200).json({
            message: "Deleted Employee Successfully;"
        })
    }
} 