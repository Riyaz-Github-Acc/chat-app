"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateMessageSchema = void 0;
const v4_1 = require("zod/v4");
exports.CreateMessageSchema = v4_1.z.strictObject({
    senderId: v4_1.z.uuid({ error: 'Invalid sender ID' }).trim(),
    receiverId: v4_1.z.uuid({ error: 'Invalid receiver ID' }).trim(),
    text: v4_1.z.string().trim().nullable().optional(),
    image: v4_1.z.url({ error: "Image URL is invalid." }).trim().nullable().optional()
}).refine((data) => data.text || data.image, { error: "Either text or image must be provided" });
