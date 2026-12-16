import pino from "pino";
import { env } from "./env";

export const logger = pino({
  name: "cloudcart-service",  // It helps identify which application generated a log.

  level:
    env.NODE_ENV === "development"
      ? "debug"
      : "info",

  transport:
    env.NODE_ENV === "development"
      ? {
          target: "pino-pretty",  // o use the pino-pretty package as the transport. to make human readable
          options: {
            colorize: true,  // Adds terminal colors to log output.
            translateTime: "SYS:standard" // Converts Unix timestamp values into readable system time.
          }
        }
      : undefined
       // - Development → human-readable logs.
       // - Production → structured JSON logs.
});



// fatal 60 Application cannot continue.
// error 50 An operation failed.
// warn  40 Something unusual happened.
// info. 30 Normal application events.
// debug 20 Detailed debugging information.
// trace 10 Very detailed execution information.