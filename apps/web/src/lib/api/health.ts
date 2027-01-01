import type { HealthResponse } from "@make-my-marriage/shared";

// Browser-side infrastructure read through the same-origin API proxy.
// Add feature-specific requests in features/ when those modules are approved.
export async function getHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const response = await fetch("/api/v1/health", {
    headers: { Accept: "application/json" },
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new Error("The API is temporarily unavailable.");
  }

  const result: unknown = await response.json();

  if (
    typeof result !== "object" ||
    result === null ||
    !("success" in result) ||
    result.success !== true ||
    !("data" in result) ||
    typeof result.data !== "object" ||
    result.data === null ||
    !("status" in result.data) ||
    result.data.status !== "ok"
  ) {
    throw new Error("The API returned an unexpected health response.");
  }

  return { success: true, data: { status: "ok" } };
}
