"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.server = exports.io = exports.app = exports.getReceiverSocketId = void 0;
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
const app = (0, express_1.default)();
exports.app = app;
const server = http_1.default.createServer(app);
exports.server = server;
const io = new socket_io_1.Server(server, {
    cors: {
        origin: ['http://localhost:5173']
    }
});
exports.io = io;
const userSocketMap = {};
io.on('connection', (socket) => {
    console.log(`User connect to the chat: ${socket.id}`);
    const rawUserId = socket.handshake.query?.userId;
    const userId = Array.isArray(rawUserId) ? rawUserId[0] : rawUserId;
    if (typeof userId === 'string') {
        userSocketMap[userId] = socket.id;
        io.emit('onlineUsers', Object.keys(userSocketMap));
    }
    socket.on('disconnect', () => {
        console.log(`User disconnected from the chat: ${socket.id}`);
        if (typeof userId === 'string') {
            delete userSocketMap[userId];
            io.emit('onlineUsers', Object.keys(userSocketMap));
        }
    });
});
const getReceiverSocketId = (userId) => {
    return userSocketMap[userId];
};
exports.getReceiverSocketId = getReceiverSocketId;
