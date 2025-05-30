"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUsers = exports.getUserByEmail = exports.getUserById = exports.updateUser = exports.createUser = void 0;
const drizzle_orm_1 = require("drizzle-orm");
const db_1 = __importDefault(require("@/db"));
const user_schema_1 = require("@/db/schemas/user.schema");
const userReturnFields = {
    id: user_schema_1.usersTable.id,
    username: user_schema_1.usersTable.username,
    email: user_schema_1.usersTable.email,
    profilePic: user_schema_1.usersTable.profilePic,
    createdAt: user_schema_1.usersTable.createdAt,
    updatedAt: user_schema_1.usersTable.updatedAt,
};
const createUser = async (userData) => {
    const result = await db_1.default.insert(user_schema_1.usersTable).values(userData).returning(userReturnFields);
    return result[0] || null;
};
exports.createUser = createUser;
const updateUser = async (userId, profilePic) => {
    const result = await db_1.default.update(user_schema_1.usersTable).set({ profilePic }).where((0, drizzle_orm_1.eq)(user_schema_1.usersTable.id, userId)).returning(userReturnFields);
    return result[0] || null;
};
exports.updateUser = updateUser;
const getUserById = async (userId) => {
    return await db_1.default.query.usersTable.findFirst({
        where: (0, drizzle_orm_1.eq)(user_schema_1.usersTable.id, userId),
        columns: { password: false }
    });
};
exports.getUserById = getUserById;
const getUserByEmail = async (email) => {
    return await db_1.default.query.usersTable.findFirst({
        where: (0, drizzle_orm_1.eq)(user_schema_1.usersTable.email, email),
    });
};
exports.getUserByEmail = getUserByEmail;
const getAllUsers = async (loggedInUserId) => {
    return await db_1.default.query.usersTable.findMany({
        where: (0, drizzle_orm_1.ne)(user_schema_1.usersTable.id, loggedInUserId),
        columns: { password: false }
    });
};
exports.getAllUsers = getAllUsers;
