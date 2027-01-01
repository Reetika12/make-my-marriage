import type { HealthResponse } from "@make-my-marriage/shared";
import { Router } from "express";

export const healthRouter = Router();

healthRouter.get("/health", (_request, response) => {
  const body: HealthResponse = { success: true, data: { status: "ok" } };
  response.json(body);
});
