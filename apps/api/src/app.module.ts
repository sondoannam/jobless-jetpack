import { Module, type DynamicModule } from "@nestjs/common";
import { LoggerModule } from "nestjs-pino";

import type { AppConfig } from "./config/app-config.js";
import { HealthModule } from "./health/health.module.js";
import { createRequestId } from "./http/request-id.js";

@Module({})
export class AppModule {
  static register(config: AppConfig): DynamicModule {
    return {
      module: AppModule,
      imports: [
        LoggerModule.forRoot({
          pinoHttp: {
            level: config.logLevel,
            genReqId: createRequestId,
            redact: {
              paths: [
                "req.headers.authorization",
                "req.headers.cookie",
                "res.headers.set-cookie",
              ],
              censor: "[REDACTED]",
            },
          },
        }),
        HealthModule,
      ],
    };
  }
}
