import { Router } from "express";

import { PermissionRepository } from "../repositories/permission.repositories.js";
import { PermissionServices } from "../services/permission.services.js";
import { PermissionController } from "../controllers/permission.controller.js";
import { asyncHandler } from "common/utils/async-handler.js";


const router = Router()

const repo = new PermissionRepository();
const service = new PermissionServices(repo);
const controller = new PermissionController(service);

console.log("permission routes.ts");
router.get("/", (req, res, next) => {
    console.log("GET on permission!");
    next();
}, asyncHandler(controller.getAll.bind(controller)));
router.post("/", asyncHandler(controller.create.bind(controller)));
router.get("/:code", asyncHandler(controller.getByCode.bind(controller)));
router.patch("/:code", asyncHandler(controller.update.bind(controller)));
router.delete("/:code", asyncHandler(controller.delete.bind(controller)));

export default router;