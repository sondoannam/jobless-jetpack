import type { Server } from "node:http";

import type { INestApplication } from "@nestjs/common";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import {
  ApiErrorSchema,
  HealthResponseSchema,
} from "@jobless-jetpack/contracts";

import { createApp } from "./bootstrap.js";

describe("API foundation", () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createApp({
      NODE_ENV: "test",
      PORT: "3001",
      API_PREFIX: "api/v1",
      WEB_ORIGIN: "http://localhost:3000",
      LOG_LEVEL: "silent",
    });
  });

  afterAll(async () => {
    await app.close();
  });

  it("returns a contract-valid health response", async () => {
    const response = await request(app.getHttpServer() as Server)
      .get("/api/v1/health")
      .expect(200);

    expect(HealthResponseSchema.parse(response.body as unknown).status).toBe(
      "ok",
    );
    expect(response.headers["x-request-id"]).toBeTruthy();
  });

  it("maps missing routes to the public error contract", async () => {
    const response = await request(app.getHttpServer() as Server)
      .get("/api/v1/missing")
      .expect(404);

    const error = ApiErrorSchema.parse(response.body as unknown);
    expect(error.code).toBe("NOT_FOUND");
    expect(error.requestId).toBe(response.headers["x-request-id"]);
  });

  it("applies security and CORS headers", async () => {
    const response = await request(app.getHttpServer() as Server)
      .options("/api/v1/health")
      .set("Origin", "http://localhost:3000")
      .set("Access-Control-Request-Method", "GET")
      .expect(204);

    expect(response.headers["access-control-allow-origin"]).toBe(
      "http://localhost:3000",
    );
    expect(response.headers["x-content-type-options"]).toBe("nosniff");
  });
});
