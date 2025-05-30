"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.protectedRoute = void 0;
const user_service_1 = require("@/services/user.service");
const jwt_1 = require("@/utils/jwt");
const protectedRoute = async (req, res, next) => {
    try {
        const { auth_token } = req.cookies;
        if (!auth_token) {
            res.status(401).json({ success: false, message: 'Auth token is not found.' });
            return;
        }
        const verifiedToken = (0, jwt_1.verifyToken)(auth_token);
        if (!verifiedToken) {
            res.status(401).json({ success: false, message: 'Auth token is not valid.' });
            return;
        }
        const user = await (0, user_service_1.getUserById)(verifiedToken.userId);
        if (!user) {
            res.status(404).json({ success: false, message: 'User details not found.' });
            return;
        }
        req.user = user;
        next();
    }
    catch (error) {
        console.error('Error in protected route middleware: ', error);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
};
exports.protectedRoute = protectedRoute;
