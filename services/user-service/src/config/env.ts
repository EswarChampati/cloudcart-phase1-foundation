import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce.number().default(4001),

  MONGODB_URI: z.string().min(1),

  JWT_SECRET: z.string().min(32),

  JWT_EXPIRES_IN: z.string().default("1d"),

  FRONTEND_URL: z.string().url()
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("User Service environment validation failed");
  console.error(result.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = result.data;