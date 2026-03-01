import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.string().default("7000"),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  //JWT_SECRET: z.string().min(1),
});

const env = envSchema.parse(process.env);
console.log(process.env);

export const config = {
  port: Number(env.PORT),
  nodeEnv: env.NODE_ENV,
  //jwtSecret: env.JWT_SECRET,
};
