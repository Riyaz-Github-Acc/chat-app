"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkAuth = exports.updateProfile = exports.logout = exports.login = exports.signup = void 0;
const v4_1 = require("zod/v4");
const cloudinary_config_1 = __importDefault(require("@/config/cloudinary.config"));
const user_service_1 = require("@/services/user.service");
const bcrypt_1 = require("@/utils/bcrypt");
const jwt_1 = require("@/utils/jwt");
const user_validator_1 = require("@/validators/user.validator");
const signup = async (req, res) => {
    try {
        const validatedData = user_validator_1.CreateUserSchema.parse(req.body);
        const { username, email, password, profilePic } = validatedData;
        const userExists = await (0, user_service_1.getUserByEmail)(email);
        if (userExists) {
            res.status(409).json({ success: false, message: 'Email already in use.' });
            return;
        }
        const hashedPassword = await (0, bcrypt_1.hashPassword)(password);
        const newUser = await (0, user_service_1.createUser)({ username, email, password: hashedPassword, profilePic: profilePic || '' });
        if (!newUser) {
            res.status(400).json({ success: false, message: 'Error during creating an user.' });
            return;
        }
        (0, jwt_1.generateToken)(newUser.id, res);
        res.status(201).json({ success: true, message: 'User created successfully.', record: newUser });
    }
    catch (error) {
        if (error instanceof v4_1.ZodError) {
            console.error('Signup validation error: ', error.issues);
            res.status(400).json({ success: false, message: error.issues[0].message });
            return;
        }
        console.error("Error during signup:", error);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
};
exports.signup = signup;
const login = async (req, res) => {
    try {
        const validatedData = user_validator_1.LoginUserSchema.parse(req.body);
        const { email, password } = validatedData;
        const user = await (0, user_service_1.getUserByEmail)(email);
        if (!user) {
            res.status(404).json({ success: false, message: 'User not found for this email.' });
            return;
        }
        const { password: hashedPassword, ...userDetails } = user;
        const verifiedPassword = await (0, bcrypt_1.verifyPassword)(password, hashedPassword);
        if (!verifiedPassword) {
            res.status(400).json({ success: false, message: 'Invalid credentials.' });
            return;
        }
        (0, jwt_1.generateToken)(user.id, res);
        res.status(200).json({ success: true, message: 'User logged in successful.', record: userDetails });
    }
    catch (error) {
        if (error instanceof v4_1.ZodError) {
            console.error('Login validation error: ', error.issues);
            res.status(400).json({ success: false, message: error.issues[0].message });
            return;
        }
        console.error('Error during login user: ', error);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
};
exports.login = login;
const logout = async (req, res) => {
    try {
        res.cookie('auth_token', '', { maxAge: 0 });
        res.status(200).json({ success: true, message: 'User logged out successfully' });
    }
    catch (error) {
        console.error('Error during login user: ', error);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
};
exports.logout = logout;
const updateProfile = async (req, res) => {
    try {
        const { profilePic } = req.body;
        const userId = req.user?.id;
        if (!profilePic) {
            res.status(400).json({ success: false, message: 'Profile picture is required.' });
            return;
        }
        if (!userId) {
            res.status(401).json({ success: false, message: 'User not authenticated.' });
            return;
        }
        const uploadedRes = await cloudinary_config_1.default.uploader.upload(profilePic, { folder: 'chat_app/profile_pics' });
        const updatedUser = await (0, user_service_1.updateUser)(userId, uploadedRes.secure_url);
        if (!updatedUser) {
            res.status(400).json({ success: false, message: 'Couldn\'t update the user.' });
            return;
        }
        res.status(200).json({ success: true, message: 'User profile updated successfully.', record: updatedUser });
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
exports.updateProfile = updateProfile;
const checkAuth = async (req, res) => {
    try {
        res.status(200).json({ success: true, message: 'User details fetched successfully.', record: req.user });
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
exports.checkAuth = checkAuth;
