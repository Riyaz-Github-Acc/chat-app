"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const message_controller_1 = require("@/controllers/message.controller");
const auth_middleware_1 = require("@/middlewares/auth.middleware");
const router = express_1.default.Router();
router.get('/users', auth_middleware_1.protectedRoute, message_controller_1.getUsersForSidebar);
router.get('/:chatUserId', auth_middleware_1.protectedRoute, message_controller_1.getMessages);
router.post('/:receiverId', auth_middleware_1.protectedRoute, message_controller_1.postMessage);
exports.default = router;
