import UserModel from '../models/user.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import config from '../config/config.js';

const emailRegex = /^[^\s@]+@[^\s@]+\.(com|in)$/i;

export const UserRegister = async (req, res, next) => {
    try {
        const { email, password, username } = req.body;

        if (!email || !password || !username) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            })
        };

        if (typeof email !== "string" || typeof password !== "string" || typeof username !== "string") {
            return res.status(400).json({
                success: false,
                message: "Invalid input",
            });
        }

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email",
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters",
            });
        }

        if (username.trim().length < 3) {
            return res.status(400).json({
                success: false,
                message: "Username must be at least 3 characters",
            });
        }

        const userExist = await UserModel.findOne({ email });

        if (userExist) {
            return res.status(409).json({
                success: false,
                message: "User already exist",
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await UserModel.create({
            username,
            email,
            password: hashedPassword,
        });

        return res.status(201).json({
            success: true,
            message: "User is created successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            }
        });
    }
    catch (error) {
        next(error);
    }
}

export const UserLogin = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        if (typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({
                success: false,
                message: "Invalid input",
            });
        }

        const user = await UserModel.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            })
        }

        const valid = await bcrypt.compare(password, user.password);

        if (!valid) {
            return res.status(401).json({
                success: false,
                message: "Password is not valid",
            });
        }

        const token = jwt.sign({ id: user._id }, config.SECRET, { expiresIn: "1d" });

        return res.status(200).json({
            success: true,
            message: "Login Successfully",
            user:{
                id: user._id,
                username: user.username,
                email: user.email,
            },
            token,
        });
    }
    catch (error) {
        next(error);
    }
}

export const getMe = (req, res) => {
    const user = req.user;

    return res.status(200).json({
        success: true,
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
        }
    });
}


export const updateProfile = async (req, res, next) =>{
    try {
        const { username, email } = req.body;

        if (!username || !email) {
            return res.status(400).json({
                success: false,
                message: 'Username and email are required'
            });
        }

        if (typeof username !== 'string' || typeof email !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Invalid input'
            });
        }

        const trimmedUsername = username.trim();
        const normalizedEmail = email.trim();

        if (trimmedUsername.length < 3) {
            return res.status(400).json({
                success: false,
                message: 'Username must be at least 3 characters'
            });
        }

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid email'
            });
        }

        const user = await UserModel.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const emailExists = await UserModel.findOne({
            email: normalizedEmail,
            _id: { $ne: user._id }
        });

        if (emailExists) {
            return res.status(409).json({
                success: false,
                message: 'Email is already in use'
            });
        }

        user.username = trimmedUsername;
        user.email = normalizedEmail;

        await user.save();

        return res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        next(error);
    }
};

export const changePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        if (typeof currentPassword !== 'string' || typeof newPassword !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Passwords must be strings'
            });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'New password must be at least 6 characters'
            });
        }

        const user = await UserModel
            .findById(req.user._id)
            .select('+password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: 'Current password is incorrect'
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        await user.save();

        return res.status(200).json({
            success: true,
            message: 'Password changed successfully'
        });

    } catch (error) {
        next(error);
    }
};





