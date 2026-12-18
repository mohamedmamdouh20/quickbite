import { Router } from "express";
import { healthRouter } from "./app/health/health.routes.js";
import { authRouter } from "./app/auth/routes/routes.js";

const router = Router();

router.use("/auth", authRouter);
router.use("/health", healthRouter);
export { router };
