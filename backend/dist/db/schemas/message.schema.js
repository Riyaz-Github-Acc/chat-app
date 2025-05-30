"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.messagesTable = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const pg_core_1 = require("drizzle-orm/pg-core");
const user_schema_1 = require("@/db/schemas/user.schema");
exports.messagesTable = (0, pg_core_1.pgTable)("messages", {
    id: (0, pg_core_1.uuid)('id').default((0, drizzle_orm_1.sql) `gen_random_uuid()`).primaryKey(),
    senderId: (0, pg_core_1.uuid)('sender_id').references(() => user_schema_1.usersTable.id).notNull(),
    receiverId: (0, pg_core_1.uuid)('receiver_id').references(() => user_schema_1.usersTable.id).notNull(),
    text: (0, pg_core_1.text)(),
    image: (0, pg_core_1.text)(),
    createdAt: (0, pg_core_1.timestamp)('created_at').notNull().defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').notNull().defaultNow().$onUpdate(() => new Date()),
});
