import express from "express";
import cors from "cors";
import helmet from "helmet";
import pinoHttp from "pino-http";

import { env } from "./config/env";
import { logger } from "./config/logger";

import healthRoutes from "./routes/health.routes";
import { errorMiddleware } from "./middleware/error.middleware";

const app = express();

// Security headers
app.use(helmet());

// CORS
app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true
  })
);

// Request body parsing
app.use(express.json({ limit: "1mb" }));  // For application/json


app.use(express.urlencoded({
  extended: true,  // for nested objects to add into teh body
  limit: "1mb"
}));   // For application/x-www-form-urlencoded

// HTTP request logging
app.use(pinoHttp({
  logger
}));

// Health routes
app.use("/health", healthRoutes);

// API routes will be registered here later.

// Error handler must be registered last.
app.use(errorMiddleware);

export default app;