import { z } from "zod";

const environmentSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  LOG_LEVEL: z
    .enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"])
    .default("info"),
  MONGODB_URI: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z
      .string()
      .regex(/^mongodb(?:\+srv)?:\/\//)
      .optional(),
  ),
});

export function readEnvironment() {
  const parsed = environmentSchema.safeParse(process.env);

  if (!parsed.success) {
    const fields = parsed.error.issues.map((issue) => issue.path.join("."));
    // Report variable names only. Values may contain credentials.
    throw new Error(
      `Invalid environment configuration for ${fields.join(", ")}.`,
    );
  }

  return parsed.data;
}
