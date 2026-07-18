
import { EmployeeController } from "../controllers/employee.controller.js";
import { EmployeeRepository } from "../repositories/employee.repository.js";
import { EmployeeService } from "../services/employee.service.js";
import { Router } from "express";
import { asyncHandler } from "../../../common/utils/async-handler.js";
import { authenticate } from "common/middleware/authenticate.middleware.js";
import { authorize } from "common/middleware/authorize.middleware.js";

const router = Router()

// dependancy injection
const employeeRepository = new EmployeeRepository();
const employeeService = new EmployeeService(employeeRepository);
const employeeController = new EmployeeController(employeeService);

router.get("/", authenticate,  asyncHandler(employeeController.getAll.bind(employeeController)));
router.post("/", authenticate, authorize("employee.create"), asyncHandler(employeeController.create.bind(employeeController)));
router.get("/:empCode", asyncHandler(employeeController.getByEmployeeCode.bind(employeeController)));
router.patch("/:empCode", asyncHandler(employeeController.update.bind(employeeController)));
router.delete("/:empCode", asyncHandler(employeeController.delete.bind(employeeController)));


export default router;