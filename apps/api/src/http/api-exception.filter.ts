import {
  Catch,
  HttpException,
  type ArgumentsHost,
  type ExceptionFilter,
} from "@nestjs/common";
import type { Request, Response } from "express";

import type { ApiError } from "@jobless-jetpack/contracts";

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const request = context.getRequest<Request>();
    const response = context.getResponse<Response>();
    const statusCode =
      exception instanceof HttpException
        ? exception.getStatus()
        : 500;

    const body: ApiError = {
      statusCode,
      code: this.errorCode(statusCode),
      message:
        statusCode === 500
          ? "Unexpected server error"
          : this.errorMessage(exception),
      requestId:
        typeof request.id === "string"
          ? request.id
          : typeof request.id === "number"
            ? request.id.toString()
            : "unknown",
      timestamp: new Date().toISOString(),
      path: request.originalUrl,
    };

    response.status(statusCode).json(body);
  }

  private errorCode(statusCode: number): string {
    if (statusCode === 404) return "NOT_FOUND";
    if (statusCode === 400) return "BAD_REQUEST";
    return statusCode >= 500 ? "INTERNAL_ERROR" : "HTTP_ERROR";
  }

  private errorMessage(exception: unknown): string {
    if (!(exception instanceof HttpException)) return "Request failed";
    const response = exception.getResponse();

    if (typeof response === "string") return response;
    if (
      typeof response === "object" &&
      "message" in response
    ) {
      const message = response.message;
      return Array.isArray(message)
        ? message.join(", ")
        : String(message);
    }

    return exception.message;
  }
}
