import { AppEnvironmentSchema } from "./app-config.schema.js";

export interface AppConfig {
  nodeEnv: "development" | "test" | "production";
  port: number;
  apiPrefix: string;
  webOrigin: string;
  logLevel: "fatal" | "error" | "warn" | "info" | "debug" | "trace" | "silent";
}

export function parseAppConfig(
  environment: Record<string, string | undefined>,
): AppConfig {
  const parsed = AppEnvironmentSchema.parse(environment);

  return {
    nodeEnv: parsed.NODE_ENV,
    port: parsed.PORT,
    apiPrefix: parsed.API_PREFIX,
    webOrigin: new URL(parsed.WEB_ORIGIN).origin,
    logLevel: parsed.LOG_LEVEL,
  };
}
