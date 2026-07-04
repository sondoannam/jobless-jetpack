import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiTags } from "@nestjs/swagger";

import type { HealthResponse } from "@jobless-jetpack/contracts";

@ApiTags("system")
@Controller("health")
export class HealthController {
  @Get()
  @ApiOkResponse({ description: "API process is ready to receive requests." })
  check(): HealthResponse {
    return {
      status: "ok",
      service: "jobless-jetpack-api",
      version: "0.0.0",
      timestamp: new Date().toISOString(),
    };
  }
}
