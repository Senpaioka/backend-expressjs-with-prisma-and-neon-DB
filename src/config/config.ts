import dotenv from "dotenv";
import { envSchema } from "./config.schema.js";
import { z } from "zod";

// Load .env file
dotenv.config();

// Validate environment variables
const parsedEnv = envSchema.safeParse(process.env);


if (!parsedEnv.success) {

    const formattedErrors = z.treeifyError(parsedEnv.error);

    console.error("Invalid environment variables:");
    console.dir(formattedErrors, { depth: null });

    process.exit(1);
}

// Export validated env
const env = {
    PORT: Number(parsedEnv.data.PORT),
    NODE_ENV: parsedEnv.data.NODE_ENV,
    JWT_SECRET: parsedEnv.data.JWT_SECRET,
    DATABASE_URL: parsedEnv.data.DATABASE_URL,
    EMAIL_USER: parsedEnv.data.EMAIL_USER,
    EMAIL_PASS: parsedEnv.data.EMAIL_PASS,
    CLOUDINARY_CLOUD_NAME: parsedEnv.data.CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY: parsedEnv.data.CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET: parsedEnv.data.CLOUDINARY_API_SECRET,
};

export {env};


