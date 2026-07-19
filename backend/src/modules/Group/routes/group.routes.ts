import { Router } from "express";

import { EmployeeRepository } from "@modules/employee/repositories/employee.repository.js";
import { GroupRepository } from "../repositories/group.repositroy.js";
import { GroupService } from "../services/group.service.js";
import { asyncHandler } from "../../../common/utils/async-handler.js";
import { GroupController } from "../controllers/group.controller.js";
import { PermissionRepository } from "@modules/permission/repositories/permission.repositories.js";


const empRepo = new EmployeeRepository();
const grpRepo = new GroupRepository();
const permRepo = new PermissionRepository();
const service = new GroupService(empRepo, grpRepo, permRepo);
const controller = new GroupController(service);

const router = Router();

router.post("/", asyncHandler(controller.create.bind(controller)));
router.get("/", asyncHandler(controller.getAll.bind(controller)));
router.get("/:id", asyncHandler(controller.getById.bind(controller)));
router.patch("/assign/:empCode", asyncHandler(controller.assignGroups.bind(controller)));

export default router;