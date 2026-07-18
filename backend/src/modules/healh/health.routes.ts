import { Router } from "express";
import { HealthCheck } from "./health.controller.js";

const router = Router();

router.get("/", HealthCheck);

export default router;
