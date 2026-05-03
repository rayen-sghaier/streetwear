import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.string().default("development"),
  PORT: z.coerce.number().default(5000),
  MONGODB_URL: z.string().min(1, "MONGODB_URL is required."),
  MONGODB_DB_NAME: z.string().default("dropzone"),
  DNS_SERVERS: z.string().default("1.1.1.1,8.8.8.8"),
  ALLOW_JSON_FALLBACK: z
    .enum(["true", "false"])
    .default("false")
    .transform((value) => value === "true"),
  JWT_SECRET: z.string().min(12).default("dropzone-dev-secret-change-me"),
  ADMIN_EMAIL: z.string().email().default("admin@dropzone.local"),
  ADMIN_PASSWORD: z.string().min(6).default("dropzone-admin"),
  TELEGRAM_BOT_TOKEN: z.string().optional(),
  TELEGRAM_CHAT_ID: z.string().optional(),
  FRONTEND_URL: z.string().default("http://localhost:3000"),
  SERVER_PUBLIC_URL: z.string().default("http://localhost:5000")
});

export const env = envSchema.parse(process.env);
