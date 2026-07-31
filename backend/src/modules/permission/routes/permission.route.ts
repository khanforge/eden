import { Router } from "express";

import { PermissionRepository } from "../repositories/permission.repositories.js";
import { PermissionServices } from "../services/permission.services.js";
import { PermissionController } from "../controllers/permission.controller.js";
import { asyncHandler } from "../../../common/utils/async-handler.js";
import { CompanyRepository } from "../../company/repositories/company.respository.js";
import { authenticate } from "common/middleware/authenticate.middleware.js";
import { authorize } from "common/middleware/authorize.middleware.js";


const router = Router()

const repo = new PermissionRepository();
const companyRepo = new CompanyRepository();
const service = new PermissionServices(repo, companyRepo);
const controller = new PermissionController(service);

router.get("/:companySlug", authenticate, authorize("permission.view"), asyncHandler(controller.getAll.bind(controller)));
router.post("/:companySlug", authenticate, authorize("permission.create"),  asyncHandler(controller.create.bind(controller)));
router.get("/:companySlug/:code", authenticate, authorize("permission.view"), asyncHandler(controller.getByCode.bind(controller)));
router.patch("/:companySlug/:code", authenticate, authorize("permission.update"),  asyncHandler(controller.update.bind(controller)));
router.delete("/:companySlug/:code", authenticate, authorize("permission.delete"),  asyncHandler(controller.delete.bind(controller)));

export default router;