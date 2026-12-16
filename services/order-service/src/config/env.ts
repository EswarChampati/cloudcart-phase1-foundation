import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce.number().default(4003),

  MONGODB_URI: z.string().min(1),

  FRONTEND_URL: z.string().url(),

  USER_SERVICE_URL: z.string().url(),

  PRODUCT_SERVICE_URL: z.string().url(),

  PAYMENT_SERVICE_URL: z.string().url()
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Order Service environment validation failed");
  console.error(result.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = result.data;