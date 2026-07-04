import { randomUUID } from "node:crypto";

import type { IncomingMessage, ServerResponse } from "node:http";

export function createRequestId(
  request: IncomingMessage,
  response: ServerResponse,
): string {
  const incoming = request.headers["x-request-id"];
  const requestId =
    typeof incoming === "string" && incoming.trim() !== ""
      ? incoming
      : randomUUID();

  response.setHeader("x-request-id", requestId);
  return requestId;
}
