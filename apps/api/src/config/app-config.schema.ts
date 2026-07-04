import { z } from "zod";

const originSchema = z.url().refine((value) => {
  const url = new URL(value);
  return url.pathname === "/" && url.search === "" && url.hash === "";
}, "WEB_ORIGIN must be an origin without a path, query, or hash");

export const AppEnvironmentSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]),
  PORT: z.coerce.number().int().min(1).max(65_535),
  API_PREFIX: z
    .string()
    .regex(/^[a-z0-9][a-z0-9/-]*[a-z0-9]$/)
    .default("api/v1"),
  WEB_ORIGIN: originSchema,
  LOG_LEVEL: z
    .enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"])
    .default("info"),
});
