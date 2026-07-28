
import { EmployeeController } from "../controllers/employee.controller.js";
import { EmployeeRepository } from "../repositories/employee.repository.js";
import { EmployeeService } from "../services/employee.service.js";
import { Router } from "express";
import { asyncHandler } from "../../../common/utils/async-handler.js";
import { authenticate } from "../../../common/middleware/authenticate.middleware.js";
import { authorize } from "../../../common/middleware/authorize.middleware.js";
import { CompanyRepository } from "../../company/repositories/company.respository.js";

const router = Router()

// dependancy injection
const employeeRepository = new EmployeeRepository();
const companyRepository = new CompanyRepository();
const employeeService = new EmployeeService(employeeRepository, companyRepository);
const employeeController = new EmployeeController(employeeService);

router.get("/:companySlug", authenticate, authorize("employee.view"), asyncHandler(employeeController.getAll.bind(employeeController)));
router.post("/:companySlug", authenticate, authorize("employee.create"), asyncHandler(employeeController.create.bind(employeeController)));
router.get("/:companySlug/:empCode", authenticate, asyncHandler(employeeController.getByEmployeeCode.bind(employeeController)));
router.patch("/:companySlug/:empCode", authenticate, authorize("employee.update"), asyncHandler(employeeController.update.bind(employeeController)));
router.delete("/:companySlug/:empCode", authenticate, authorize("employee.delete"), asyncHandler(employeeController.delete.bind(employeeController)));

// router.get("/", authenticate, asyncHandler(employeeController.getAll.bind(employeeController)));
// router.post("/", asyncHandler(employeeController.create.bind(employeeController)));
// router.get("/:empCode", authenticate, asyncHandler(employeeController.getByEmployeeCode.bind(employeeController)));
// router.patch("/:empCode", authenticate, authorize("employee.update"), asyncHandler(employeeController.update.bind(employeeController)));
// router.delete("/:empCode", authenticate, authorize("employee.delete"), asyncHandler(employeeController.delete.bind(employeeController)));


export default router;