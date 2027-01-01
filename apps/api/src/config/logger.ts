import pino from "pino";

export const logger = pino({
  base: undefined,
  redact: {
    paths: [
      "req.headers",
      "req.body",
      "res.headers",
      "cookie",
      "authorization",
      "token",
      "password",
    ],
    censor: "[REDACTED]",
  },
});
