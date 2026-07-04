import { queryOptions } from "@tanstack/react-query";
import type { AxiosInstance } from "axios";

import {
  HealthResponseSchema,
  type HealthResponse,
} from "@jobless-jetpack/contracts";

import { parseWebEnv } from "../../env.js";
import { createHttpClient } from "../../lib/http.js";

export async function fetchHealth(
  http: AxiosInstance,
): Promise<HealthResponse> {
  const response = await http.get<unknown>("/api/v1/health");
  return HealthResponseSchema.parse(response.data);
}

export function healthQueryOptions() {
  const environment = parseWebEnv(import.meta.env);
  const http = createHttpClient(environment.apiBaseUrl);

  return queryOptions({
    queryKey: ["system", "health"],
    queryFn: () => fetchHealth(http),
    retry: 1,
    staleTime: 30_000,
  });
}
