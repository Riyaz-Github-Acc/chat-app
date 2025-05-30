"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postMessage = exports.getMessages = exports.getUsersForSidebar = void 0;
const v4_1 = require("zod/v4");
const cloudinary_config_1 = __importDefault(require("@/config/cloudinary.config"));
const socket_config_1 = require("@/config/socket.config");
const message_service_1 = require("@/services/message.service");
const user_service_1 = require("@/services/user.service");
const message_validator_1 = require("@/validators/message.validator");
const getUsersForSidebar = async (req, res) => {
    try {
        const loggedInUserId = req.user?.id;
        const users = await (0, user_service_1.getAllUsers)(loggedInUserId);
        res.status(200).json({ success: true, message: 'User details fetched successfully.', record: users });
    }
    catch (error) {
        if (error instanceof v4_1.ZodError) {
            console.error('Update validation error: ', error.issues);
            res.status(400).json({ success: false, message: error.issues[0].message });
            return;
        }
        console.error('Error during updating user: ', error);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
};
exports.getUsersForSidebar = getUsersForSidebar;
const getMessages = async (req, res) => {
    try {
        const { chatUserId } = req.params;
        const loggedInUserId = req.user?.id;
        const messages = await (0, message_service_1.getAllMessages)(loggedInUserId, chatUserId);
        res.status(200).json({ success: true, message: 'Messages fetched successfully.', record: messages });
    }
    catch (error) {
        if (error instanceof v4_1.ZodError) {
            console.error('Update validation error: ', error.issues);
            res.status(400).json({ success: false, message: error.issues[0].message });
            return;
        }
        console.error('Error during updating user: ', error);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
};
exports.getMessages = getMessages;
const postMessage = async (req, res) => {
    try {
        const senderId = req.user?.id;
        const { receiverId } = req.params;
        if (!senderId) {
            res.status(401).json({ success: false, message: 'User not authenticated.' });
            return;
        }
        if (!receiverId) {
            res.status(401).json({ success: false, message: 'Receiver id is required.' });
            return;
        }
        const { text, image } = req.body;
        if (!text && !image) {
            res.status(400).json({ success: false, message: 'Message should contain either text or image.' });
            return;
        }
        let imageUrl = null;
        if (image) {
            const uploadedRes = await cloudinary_config_1.default.uploader.upload(image);
            imageUrl = uploadedRes.secure_url;
        }
        ;
        const messageData = {
            senderId,
            receiverId,
            text: text || null,
            image: imageUrl,
        };
        const validatedData = message_validator_1.CreateMessageSchema.parse(messageData);
        const [newMessage] = await (0, message_service_1.createMessage)(validatedData);
        const receiverSocketId = (0, socket_config_1.getReceiverSocketId)(receiverId);
        if (receiverSocketId) {
            console.log(newMessage, 'nwe');
            socket_config_1.io.to(receiverSocketId).emit('newMessage', newMessage);
        }
        res.status(201).json({ success: true, message: 'Message sent successfully.', record: newMessage });
    }
    catch (error) {
        if (error instanceof v4_1.ZodError) {
            console.error('Update validation error: ', error.issues);
            res.status(400).json({ success: false, message: error.issues[0].message });
            return;
        }
        console.error('Error during updating user: ', error);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
};
exports.postMessage = postMessage;
