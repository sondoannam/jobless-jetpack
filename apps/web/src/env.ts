import { z } from "zod";

const WebEnvironmentSchema = z.object({
  VITE_API_BASE_URL: z.url(),
});

export function parseWebEnv(environment: Record<string, unknown>): {
  apiBaseUrl: string;
} {
  const parsed = WebEnvironmentSchema.parse(environment);
  return { apiBaseUrl: new URL(parsed.VITE_API_BASE_URL).origin };
}
