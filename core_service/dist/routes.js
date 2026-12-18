import { Router } from "express";
import { healthRouter } from "./app/health/health.routes.js";
const router = Router();
router.use("/health", healthRouter);
export { router };
//# sourceMappingURL=routes.js.map