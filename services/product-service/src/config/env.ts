import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce.number().default(4002),

  MONGODB_URI: z.string().min(1),

  FRONTEND_URL: z.string().url(),

  MAX_IMAGE_SIZE_MB: z.coerce.number().default(5),

  LOCAL_UPLOAD_DIR: z.string().default("uploads/products")
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Product Service environment validation failed");
  console.error(result.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = result.data;