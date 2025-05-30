"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginUserSchema = exports.CreateUserSchema = void 0;
const v4_1 = require("zod/v4");
exports.CreateUserSchema = v4_1.z.strictObject({
    username: v4_1.z.string()
        .min(1, { error: "Username is required." })
        .min(3, { error: "Username must be at least 3 characters long." })
        .max(50, { error: "Username cannot exceed 50 characters." })
        .trim(),
    email: v4_1.z.email({ error: "Invalid email address format." })
        .min(1, { error: "Email is required." })
        .toLowerCase()
        .trim(),
    password: v4_1.z.string()
        .min(1, { error: "Password is required." })
        .min(8, { error: "Password must be at least 8 characters long." })
        .max(100, { error: "Password cannot exceed 100 characters." })
        .trim(),
    profilePic: v4_1.z.url({ error: "Profile picture URL is invalid." })
        .trim()
        .default("")
        .optional()
});
exports.LoginUserSchema = v4_1.z.strictObject({
    email: v4_1.z.email()
        .min(1, { error: "Email is required." })
        .toLowerCase()
        .trim(),
    password: v4_1.z.string()
        .min(1, { error: "Password is required." })
        .min(8, { error: "Password must be at least 8 characters long." })
        .max(100, { error: "Password cannot exceed 100 characters." })
        .trim(),
});
