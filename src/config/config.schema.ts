import { z } from "zod";

const envSchema = z.object({
    PORT: z.string().default("3000"),

    NODE_ENV: z
        .enum(["DEV", "PROD", "TEST"])
        .default("DEV"),

    JWT_SECRET: z
        .string()
        .min(1, "JWT_SECRET is required"),

    DATABASE_URL: z
        .string()
        .min(1, "DATABASE_URL is required"),

    EMAIL_USER: z
    .email(),

    EMAIL_PASS: z
    .string().min(6),

    CLOUDINARY_CLOUD_NAME:
    z.string().min(1),

    CLOUDINARY_API_KEY:
        z.string().min(1),

    CLOUDINARY_API_SECRET:
        z.string().min(1),
});

export {envSchema};
