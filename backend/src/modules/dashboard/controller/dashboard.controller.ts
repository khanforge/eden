

import { EmployeeRepository } from "../../employee/repositories/employee.repository.js";
import { Request, Response } from "express";

export class dashboardController {
    constructor(
        private readonly empRepo: EmployeeRepository
    ) { }
    async dashboardStat(_req: Request, res: Response) {
        const total = await this.empRepo.count();
        const totalActive = await this.empRepo.countActive()
        const deleted = await this.empRepo.countDeleted()

        return res.status(200).json({
            success: true,
            message: "Dashboard stat values fetched!",
            data: {
                "total": total,
                "totalActive": totalActive,
                "deleted": deleted
            }
        })
    }
}
