// Server configuration, consumed by next.config.ts. Client code uses relative
// /api/v1 URLs. No NEXT_PUBLIC variables are required by this scaffold.
const apiOrigin = new URL(process.env.API_ORIGIN ?? "http://localhost:4000");

if (
  !["http:", "https:"].includes(apiOrigin.protocol) ||
  apiOrigin.username ||
  apiOrigin.password ||
  apiOrigin.pathname !== "/" ||
  apiOrigin.search ||
  apiOrigin.hash
) {
  throw new Error(
    "API_ORIGIN must be an HTTP(S) origin without credentials or a path.",
  );
}

export const serverEnv = {
  apiOrigin: apiOrigin.origin,
};
