import type { Request, Response, NextFunction } from "express";
import { AppError } from "./AppError.js";
export declare function errorHandler(err: AppError, req: Request, res: Response, _next: NextFunction): Response<any, Record<string, any>>;
//# sourceMappingURL=errorHandler.d.ts.map