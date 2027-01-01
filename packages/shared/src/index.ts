import type { components, paths } from "./generated/api.js";

export type { components, operations, paths } from "./generated/api.js";

export type ApiErrorResponse = components["schemas"]["Error"];
export type HealthResponse =
  paths["/health"]["get"]["responses"][200]["content"]["application/json"];
