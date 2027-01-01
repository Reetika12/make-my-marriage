import { app } from "./app.js";
import { readEnvironment } from "./config/env.js";
import { logger } from "./config/logger.js";
import { connectDatabase, disconnectDatabase } from "./db/connection.js";

async function startServer() {
  const env = readEnvironment();
  logger.level = env.LOG_LEVEL;

  if (env.MONGODB_URI) {
    await connectDatabase(env.MONGODB_URI);
  }

  const server = app.listen(env.PORT, "0.0.0.0", () => {
    logger.info({ port: env.PORT }, "API listening");
  });

  let shuttingDown = false;

  const shutdown = () => {
    if (shuttingDown) return;
    shuttingDown = true;
    logger.info("API shutting down");

    const deadline = setTimeout(() => {
      logger.error("Graceful shutdown deadline exceeded");
      process.exit(1);
    }, 10000);
    deadline.unref();

    server.close(() => {
      void disconnectDatabase()
        .then(() => clearTimeout(deadline))
        .catch(() => {
          logger.error("Database shutdown failed");
          process.exitCode = 1;
        });
    });
  };

  server.on("error", () => {
    logger.error("HTTP server failed to start");
    process.exitCode = 1;
    shutdown();
  });

  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
}

void startServer().catch(() => {
  // Provider failures may contain connection credentials. Log a safe message.
  logger.error(
    "API startup failed. Check environment and configured infrastructure.",
  );
  void disconnectDatabase()
    .catch(() => logger.error("Database shutdown failed"))
    .finally(() => {
      process.exitCode = 1;
    });
});
