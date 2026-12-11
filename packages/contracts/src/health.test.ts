import { describe, expect, it } from "vitest";
import { ApiErrorSchema, HealthResponseSchema } from "./health.js";

describe("infrastructure contracts", () => {
  it("accepts a valid health response", () => {
    expect(
      HealthResponseSchema.safeParse({
        status: "ok",
        service: "api",
        timestamp: "2026-12-11T00:00:00.000Z",
      }).success,
    ).toBe(true);
  });

  it("rejects an invalid health status", () => {
    expect(
      HealthResponseSchema.safeParse({
        status: "healthy",
        service: "api",
        timestamp: "2026-12-11T00:00:00.000Z",
      }).success,
    ).toBe(false);
  });

  it("requires a typed API error", () => {
    expect(
      ApiErrorSchema.safeParse({ error: { code: "NOT_FOUND", message: "Not found" } }).success,
    ).toBe(true);
    expect(ApiErrorSchema.safeParse({ error: { code: "", message: "" } }).success).toBe(false);
  });
});
