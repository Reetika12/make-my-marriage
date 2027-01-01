import type { ApiErrorResponse } from "@make-my-marriage/shared";
import type { ErrorRequestHandler } from "express";
import { logger } from "../config/logger.js";
import { HttpError } from "../lib/http-error.js";

export const errorHandler: ErrorRequestHandler = (
  error: unknown,
  _request,
  response,
  next,
) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  let status = 500;
  let code = "INTERNAL_ERROR";
  let message = "An unexpected error occurred.";

  if (error instanceof HttpError) {
    status = error.status;
    code = error.code;
    message = error.message;
  } else if (typeof error === "object" && error !== null) {
    const errorType = "type" in error ? error.type : undefined;

    if (errorType === "entity.too.large") {
      status = 413;
      code = "PAYLOAD_TOO_LARGE";
      message = "Request body exceeds the allowed size.";
    } else if (errorType === "entity.parse.failed") {
      status = 400;
      code = "INVALID_REQUEST";
      message = "Request body must contain valid JSON.";
    } else if (
      errorType === "encoding.unsupported" ||
      errorType === "charset.unsupported"
    ) {
      status = 415;
      code = "UNSUPPORTED_MEDIA_TYPE";
      message = "Request encoding is unsupported.";
    } else if ("status" in error && error.status === 400) {
      // Decompression errors carry a 400 status without a parser type.
      status = 400;
      code = "INVALID_REQUEST";
      message = "Request body is invalid.";
    }
  }

  const requestId = String(response.getHeader("X-Request-Id"));
  const body: ApiErrorResponse = {
    success: false,
    error: { code, message },
    requestId,
  };

  if (status >= 500) {
    logger.error({ requestId, code }, "Request failed");
  }

  response.status(status).json(body);
};
