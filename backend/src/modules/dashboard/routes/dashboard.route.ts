import { Router } from "express";
import { dashboardController } from "../../dashboard/controller/dashboard.controller.js";
import { EmployeeRepository } from "../../employee/repositories/employee.repository.js";
import { asyncHandler } from "../../../common/utils/async-handler.js";
import { authenticate } from "../../../common/middleware/authenticate.middleware.js";
import { authorize } from "../../../common/middleware/authorize.middleware.js";


const router = Router()

// dependancy injection
const employeeRepository = new EmployeeRepository();
const employeeController = new dashboardController(employeeRepository);


router.get('/stat', authenticate, authorize("dashboard.view"), asyncHandler(employeeController.dashboardStat.bind(employeeController)))

export default router;