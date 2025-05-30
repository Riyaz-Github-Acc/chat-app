"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyToken = exports.generateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_config_1 = __importDefault(require("@/config/env.config"));
const generateToken = (userId, res) => {
    const token = jsonwebtoken_1.default.sign({ userId }, env_config_1.default.JWT_SECRET_KEY, { expiresIn: '1d' });
    res.cookie('auth_token', token, {
        httpOnly: true,
        secure: env_config_1.default.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 1 * 24 * 60 * 60 * 1000,
    });
};
exports.generateToken = generateToken;
const verifyToken = (token) => {
    const decoded = jsonwebtoken_1.default.verify(token, env_config_1.default.JWT_SECRET_KEY);
    if (typeof decoded === 'string') {
        throw new Error('Invalid token payload: expected object.');
    }
    return decoded;
};
exports.verifyToken = verifyToken;
