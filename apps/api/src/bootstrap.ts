import type { INestApplication } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import helmet from "helmet";
import { Logger } from "nestjs-pino";
import { ZodValidationPipe } from "nestjs-zod";

import { AppModule } from "./app.module.js";
import { parseAppConfig, type AppConfig } from "./config/app-config.js";
import { ApiExceptionFilter } from "./http/api-exception.filter.js";

export async function createApp(
  environment: Record<string, string | undefined>,
): Promise<INestApplication> {
  const config = parseAppConfig(environment);
  const app = await NestFactory.create(AppModule.register(config), {
    bufferLogs: true,
  });

  app.useLogger(app.get(Logger));
  app.use(helmet());
  app.enableCors({
    origin: config.webOrigin,
    credentials: true,
  });
  app.setGlobalPrefix(config.apiPrefix);
  app.useGlobalPipes(new ZodValidationPipe());
  app.useGlobalFilters(new ApiExceptionFilter());
  app.enableShutdownHooks();

  if (config.nodeEnv !== "production") {
    configureSwagger(app, config);
  }

  await app.init();
  return app;
}

function configureSwagger(
  app: INestApplication,
  config: AppConfig,
): void {
  const document = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle("Jobless Jetpack API")
      .setDescription("Local-first job application workflow API.")
      .setVersion("0.0.0")
      .build(),
  );

  SwaggerModule.setup(`${config.apiPrefix}/docs`, app, document);
}
