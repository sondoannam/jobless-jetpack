import { describe, expect, it } from "vitest";

import { ApiErrorSchema } from "./errors.js";
import { HealthResponseSchema } from "./health.js";

describe("HealthResponseSchema", () => {
  it("accepts the canonical health response", () => {
    const result = HealthResponseSchema.parse({
      status: "ok",
      service: "jobless-jetpack-api",
      version: "0.0.0",
      timestamp: "2026-07-04T10:00:00.000Z",
    });

    expect(result.status).toBe("ok");
  });

  it("rejects a drifted service name", () => {
    expect(() =>
      HealthResponseSchema.parse({
        status: "ok",
        service: "other-api",
        version: "0.0.0",
        timestamp: "2026-07-04T10:00:00.000Z",
      }),
    ).toThrow();
  });
});

describe("ApiErrorSchema", () => {
  it("accepts the canonical public error", () => {
    const result = ApiErrorSchema.parse({
      statusCode: 404,
      code: "NOT_FOUND",
      message: "Route not found",
      requestId: "request-123",
      timestamp: "2026-07-04T10:00:00.000Z",
      path: "/api/v1/missing",
    });

    expect(result.code).toBe("NOT_FOUND");
  });

  it("rejects errors without correlation identity", () => {
    expect(() =>
      ApiErrorSchema.parse({
        statusCode: 500,
        code: "INTERNAL_ERROR",
        message: "Unexpected error",
        timestamp: "2026-07-04T10:00:00.000Z",
        path: "/api/v1/health",
      }),
    ).toThrow();
  });
});
