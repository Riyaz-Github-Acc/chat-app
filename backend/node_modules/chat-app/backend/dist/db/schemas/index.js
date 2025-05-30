"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schema = void 0;
const message_schema_1 = require("@/db/schemas/message.schema");
const user_schema_1 = require("@/db/schemas/user.schema");
exports.schema = {
    usersTable: user_schema_1.usersTable,
    messagesTable: message_schema_1.messagesTable
};
