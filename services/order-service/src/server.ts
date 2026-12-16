import mongoose from "mongoose";

import app from "./app";
import { env } from "./config/env";
import { connectDatabase } from "./config/database";
import { logger } from "./config/logger";

async function startServer(): Promise<void> {
  try {
    await connectDatabase();

    const server = app.listen(env.PORT, () => {
      logger.info(
        `CloudCart service running on port ${env.PORT}`
      );
    });

    const shutdown = async (signal: string) => {
      logger.info({ signal }, "Graceful shutdown started");

      server.close(async () => {
        try {
          await mongoose.disconnect();

          logger.info("MongoDB disconnected");
          process.exit(0);
        } catch (error) {
          logger.error({ error }, "Shutdown failed");
          process.exit(1);
        }
      });
    };

    process.once("SIGTERM", () => void shutdown("SIGTERM"));
    process.once("SIGINT", () => void shutdown("SIGINT"));

  } catch (error) {
    logger.error({ error }, "Service startup failed");
    process.exit(1);
  }
}

void startServer();