import type { Request, Response, NextFunction } from "express";
import { v4 as uuidv4 } from "uuid";

// idea is to trace a request across single parts of the system

export function correlationId(req: Request, res: Response, next: NextFunction) {
  req.correlationId = uuidv4(); // generate a unique identifier for each request and attach to the request object

  // This adds a custom HTTP response header.
  // ex:
  /* 
    HTTP/1.1 200 OK
    Content-Type: application/json
    X-CorrelationId: 550e8400-e29b-41d4-a716-446655440000
    */
  res.setHeader("X-CorrelationId", uuidv4());
  next();
}
