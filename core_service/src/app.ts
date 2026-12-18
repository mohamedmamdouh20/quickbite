import express from "express";
import type { Express } from "express";
import { router } from "./routes.js";
import { correlationId } from "./common/correlation/correlationId.js";
import { errorHandler } from "./common/error/errorHandler.js";


export function createApp() {
  const app: Express = express(); // create teh express app

  app.use(express.json()); // to allow receiving json from the request and parse to req.body
  app.use(correlationId);
  // localhost:3000/api/
  app.use("/api", router);
  app.use(errorHandler);
  return app;
}
