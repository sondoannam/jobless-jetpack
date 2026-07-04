import { describe, expect, it } from "vitest";

import { parseAppConfig } from "./app-config.js";

const validEnvironment = {
  NODE_ENV: "test",
  PORT: "3001",
  API_PREFIX: "api/v1",
  WEB_ORIGIN: "http://localhost:3000",
  LOG_LEVEL: "silent",
};

describe("parseAppConfig", () => {
  it("parses and normalizes valid configuration", () => {
    expect(parseAppConfig(validEnvironment)).toEqual({
      nodeEnv: "test",
      port: 3001,
      apiPrefix: "api/v1",
      webOrigin: "http://localhost:3000",
      logLevel: "silent",
    });
  });

  it("rejects missing required configuration", () => {
    expect(() => parseAppConfig({})).toThrow();
  });

  it("rejects an origin containing a path", () => {
    expect(() =>
      parseAppConfig({
        ...validEnvironment,
        WEB_ORIGIN: "http://localhost:3000/app",
      }),
    ).toThrow();
  });
});
