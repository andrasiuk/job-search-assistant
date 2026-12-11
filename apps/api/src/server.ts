import { createApp } from "./app.js";
import { loadConfig } from "./config.js";
import { openDatabase } from "./db/database.js";
import { createLogger } from "./logger.js";

const config = loadConfig();
const logger = createLogger(config.LOG_LEVEL);
const database = openDatabase(config.DATA_DIR);
const app = createApp(logger);
const server = app.listen(config.API_PORT, config.API_HOST, () => {
  logger.info({ host: config.API_HOST, port: config.API_PORT }, "API server listening");
});

let shuttingDown = false;

function shutdown(): void {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info("Graceful shutdown started");

  server.close((error) => {
    database.close();
    if (error) {
      logger.error({ err: error }, "HTTP server shutdown failed");
      process.exitCode = 1;
      return;
    }
    logger.info("API server stopped");
  });
}

process.once("SIGTERM", shutdown);
process.once("SIGINT", shutdown);

server.on("error", (error: Error) => {
  logger.fatal({ err: error }, "HTTP server failed");
  database.close();
  process.exitCode = 1;
});
