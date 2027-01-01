import { randomUUID } from "node:crypto";
import type { RequestHandler } from "express";
import { logger } from "../config/logger.js";

export const requestContext: RequestHandler = (request, response, next) => {
  const requestId = randomUUID();
  const startedAt = performance.now();

  response.setHeader("X-Request-Id", requestId);
  response.setHeader("Cache-Control", "no-store");
  response.on("finish", () => {
    // No URLs, headers, request bodies, IPs or provider errors are logged.
    logger.info(
      {
        requestId,
        method: request.method,
        status: response.statusCode,
        durationMs: Math.round(performance.now() - startedAt),
      },
      "Request completed",
    );
  });

  next();
};
