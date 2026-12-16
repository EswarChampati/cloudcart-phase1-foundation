import {
  Request,
  Response,
  NextFunction
} from "express";

import { logger } from "../config/logger";

export function errorMiddleware(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  logger.error(
    { error },
    "Unhandled application error"
  );

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
}