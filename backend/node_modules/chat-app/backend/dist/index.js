"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const env_config_1 = __importDefault(require("@/config/env.config"));
const socket_config_1 = require("@/config/socket.config");
const auth_route_1 = __importDefault(require("@/routes/auth.route"));
const message_route_1 = __importDefault(require("@/routes/message.route"));
const __dirname = path_1.default.resolve();
socket_config_1.app.use(express_1.default.json({ limit: '10mb' }));
socket_config_1.app.use((0, cookie_parser_1.default)());
socket_config_1.app.use((0, cors_1.default)({
    origin: ['http://localhost:5173'],
    credentials: true
}));
socket_config_1.app.use('/api/auth', auth_route_1.default);
socket_config_1.app.use('/api/messages', message_route_1.default);
if (env_config_1.default.NODE_ENV === 'production') {
    socket_config_1.app.use(express_1.default.static(path_1.default.join(__dirname, '../frontend/dist')));
    socket_config_1.app.get('*', (req, res) => {
        res.sendFile(path_1.default.join(__dirname, '../frontend', 'dist', 'index.html'));
    });
}
socket_config_1.server.listen(env_config_1.default.PORT, () => {
    console.log(`💻 Server started to run on the port: ${env_config_1.default.PORT}`);
});
