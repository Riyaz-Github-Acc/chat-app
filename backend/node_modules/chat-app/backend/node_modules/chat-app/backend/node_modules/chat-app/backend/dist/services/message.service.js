"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMessage = exports.getAllMessages = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const db_1 = __importDefault(require("@/db"));
const message_schema_1 = require("@/db/schemas/message.schema");
const getAllMessages = async (loggedInUserId, chatUserId) => {
    const result = await db_1.default.query.messagesTable.findMany({
        where: (0, drizzle_orm_1.or)((0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(message_schema_1.messagesTable.senderId, loggedInUserId), (0, drizzle_orm_1.eq)(message_schema_1.messagesTable.receiverId, chatUserId)), (0, drizzle_orm_1.and)((0, drizzle_orm_1.eq)(message_schema_1.messagesTable.senderId, chatUserId), (0, drizzle_orm_1.eq)(message_schema_1.messagesTable.receiverId, loggedInUserId))),
        orderBy: (message_schema_1.messagesTable.createdAt),
    });
    return result;
};
exports.getAllMessages = getAllMessages;
const createMessage = async (messageData) => {
    return await db_1.default.insert(message_schema_1.messagesTable).values(messageData).returning();
};
exports.createMessage = createMessage;
