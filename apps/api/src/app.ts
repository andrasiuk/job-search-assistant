import { ApiErrorSchema, HealthResponseSchema } from "@job-search/contracts";
import express, { type ErrorRequestHandler, type Express } from "express";
import helmet from "helmet";
import type { Logger } from "pino";

export function createApp(logger: Logger): Express {
  const app = express();

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(express.json({ limit: "64kb" }));

  app.get("/health", (_request, response) => {
    const body = HealthResponseSchema.parse({
      status: "ok",
      service: "api",
      timestamp: new Date().toISOString(),
    });
    response.status(200).json(body);
  });

  app.use((_request, response) => {
    const body = ApiErrorSchema.parse({
      error: { code: "NOT_FOUND", message: "The requested resource was not found." },
    });
    response.status(404).json(body);
  });

  const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
    void _next;
    logger.error({ err: error }, "Request failed");
    const body = ApiErrorSchema.parse({
      error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred." },
    });
    response.status(500).json(body);
  };
  app.use(errorHandler);

  return app;
}
