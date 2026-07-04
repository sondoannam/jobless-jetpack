import type { AxiosInstance } from "axios";
import { describe, expect, it, vi } from "vitest";

import { parseWebEnv } from "../../env.js";
import { fetchHealth } from "./health.query.js";

describe("web configuration", () => {
  it("requires an absolute API base URL", () => {
    expect(parseWebEnv({ VITE_API_BASE_URL: "http://localhost:3001" })).toEqual(
      {
        apiBaseUrl: "http://localhost:3001",
      },
    );
    expect(() => parseWebEnv({})).toThrow();
  });
});

describe("fetchHealth", () => {
  it("parses valid API data", async () => {
    const http = {
      get: vi.fn().mockResolvedValue({
        data: {
          status: "ok",
          service: "jobless-jetpack-api",
          version: "0.0.0",
          timestamp: "2026-07-04T10:00:00.000Z",
        },
      }),
    } as unknown as AxiosInstance;

    await expect(fetchHealth(http)).resolves.toMatchObject({ status: "ok" });
  });

  it("rejects contract drift", async () => {
    const http = {
      get: vi.fn().mockResolvedValue({ data: { status: "maybe" } }),
    } as unknown as AxiosInstance;

    await expect(fetchHealth(http)).rejects.toThrow();
  });
});
