"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const v4_1 = require("zod/v4");
const envSchema = v4_1.z.object({
    NODE_ENV: v4_1.z.enum(['development', 'production']).default('development'),
    PORT: v4_1.z.string().default('5002'),
    DATABASE_URL: v4_1.z.url(),
    JWT_SECRET_KEY: v4_1.z.string(),
    CLOUDINARY_CLOUD_NAME: v4_1.z.string(),
    CLOUDINARY_API_KEY: v4_1.z.string(),
    CLOUDINARY_API_SECRET: v4_1.z.string(),
});
const envConfig = envSchema.parse(process.env);
exports.default = envConfig;
