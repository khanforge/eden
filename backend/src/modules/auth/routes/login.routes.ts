import { Router } from "express";

import { AuthController } from "../controllers/auth.controller.js";
import { EmployeeRepository } from "@modules/employee/repositories/employee.repository.js";
import { AuthService } from "../services/auth.service.js";
import { asyncHandler } from "common/utils/async-handler.js";
import { authenticate } from "common/middleware/authenticate.middleware.js";

const router = Router()

const employeeRepository = new EmployeeRepository();
const authService = new AuthService(employeeRepository);
const authController = new AuthController(authService);

console.log("login router")
router.post("/login", asyncHandler(authController.login.bind(authController)));
router.post("/logout", asyncHandler(authController.logout.bind(authController)));
router.get("/me", authenticate, asyncHandler(authController.me.bind(authController)));

export default router;