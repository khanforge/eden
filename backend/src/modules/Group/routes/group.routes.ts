import { Router } from "express";
import { EmployeeRepository } from "../../employee/repositories/employee.repository.js";
import { GroupRepository } from "../repositories/group.repositroy.js";
import { GroupService } from "../services/group.service.js";
import { asyncHandler } from "../../../common/utils/async-handler.js";
import { GroupController } from "../controllers/group.controller.js";
import { PermissionRepository } from "../../permission/repositories/permission.repositories.js";
import { CompanyRepository } from "../../company/repositories/company.respository.js";
import { authenticate } from "../../../common/middleware/authenticate.middleware.js";
import { authorize } from "../../../common/middleware/authorize.middleware.js";


const empRepo = new EmployeeRepository();
const grpRepo = new GroupRepository();
const permRepo = new PermissionRepository();
const companyRepo = new CompanyRepository()
const service = new GroupService(empRepo, grpRepo, permRepo, companyRepo);
const controller = new GroupController(service);

const router = Router();

router.post("/:companySlug", authenticate, authorize("group.create"), asyncHandler(controller.create.bind(controller)));
router.get(":companySlug/", authenticate, authorize("group.view"), asyncHandler(controller.getAll.bind(controller)));
router.get("/:id", authenticate, authorize("group.view"), asyncHandler(controller.getById.bind(controller)));
router.patch("/assign/:companySlug/:empCode", authenticate, authorize("group.update"), asyncHandler(controller.assignGroups.bind(controller)));

export default router;