// src/controllers/authController.js

import { User } from '../Models/userModel.js';
import { promisify } from 'util';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import imagekit from '../utils/ImagekitIO.js';
import {
    forgotPasswordMailGenContent,
    sendMail
} from '../utils/mail.js';

// Utility to filter an object for allowed fields
const filterObj = (obj, ...allowedFields) => {
    const newObj = {};
    Object.keys(obj).forEach(el => {
        if (allowedFields.includes(el)) newObj[el] = obj[el];
    });
    return newObj;
};

// Sign JWT Token
const signToken = id => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
};

// Create and send token in a cookie
const createSendToken = (user, statusCode, res) => {
    const token = signToken(user._id);

    const cookieOptions = {
        expires: new Date(Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000),
        httpOnly: true,
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        secure: process.env.NODE_ENV === 'production'
    };
    res.cookie('jwt', token, cookieOptions);

    user.password = undefined; // Remove password from output

    res.status(statusCode).json({
        status: 'success',
        token,
        user
    });
};

// Signup
export const signup = async (req, res, next) => {
    try {
        const newUser = await User.create({
            name: req.body.name,
            email: req.body.email,
            phoneNumber: req.body.phoneNumber,
            password: req.body.password,
            passwordConfirm: req.body.passwordConfirm,
            avatar: {
                url: req.body.avatar || 'https://ik.imagekit.io/7axxtyulep/default-avatar.jpg'
            }
        });
        createSendToken(newUser, 201, res);
    } catch (err) {
        next(err);
    }
};

// Login
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            throw new Error('Please provide email and password');
        }

        const user = await User.findOne({ email }).select('+password');
        if (!user || !(await user.correctPassword(password, user.password))) {
            throw new Error('Incorrect email or password');
        }
        createSendToken(user, 200, res);
    } catch (err) {
        res.status(401).json({ status: 'fail', message: err.message });
    }
};

// Logout
export const logout = (req, res) => {
    res.cookie('jwt', 'loggedout', {
        expires: new Date(Date.now() + 10 * 1000),
        httpOnly: true
    });
    res.status(200).json({ status: 'success' });
};

// Protect middleware
export const protect = async (req, res, next) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        } else if (req.cookies.jwt) {
            token = req.cookies.jwt;
        }

        if (!token || token === 'loggedout') {
            throw new Error('You are not logged in! Please log in to get access.');
        }

        const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

        const currentUser = await User.findById(decoded.id);
        if (!currentUser) {
            throw new Error('The user belonging to this token no longer exists.');
        }

        if (currentUser.changedPasswordAfter(decoded.iat)) {
            throw new Error('User recently changed password! Please log in again.');
        }

        req.user = currentUser;
        next();
    } catch (err) {
        res.status(401).json({ status: 'fail', message: err.message });
    }
};

// Update user details (name, phone, avatar)
export const updateMe = async (req, res, next) => {
    try {
        const filteredBody = filterObj(req.body, 'name', 'phoneNumber');

        if (req.file) {
            const file_base64 = req.file.buffer.toString('base64');
            const result = await imagekit.upload({
                file: file_base64,
                fileName: `avatar_${req.user.id}.jpg`,
                folder: 'avatars',
                useUniqueFileName: false,
                isPrivateFile: false,
                overwrite: true
            });

            filteredBody.avatar = {
                public_id: result.fileId,
                url: result.url
            };
        }

        const updatedUser = await User.findByIdAndUpdate(req.user.id, filteredBody, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({
            status: 'success',
            data: { user: updatedUser }
        });
    } catch (err) {
        next(err);
    }
};


// Update user password
export const updatePassword = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select('+password');
        if (!(await user.correctPassword(req.body.passwordCurrent, user.password))) {
            throw new Error('Your current password is wrong');
        }
        user.password = req.body.password;
        user.passwordConfirm = req.body.passwordConfirm;
        await user.save();
        createSendToken(user, 200, res);
    } catch (err) {
        res.status(401).json({ status: 'fail', message: err.message });
    }
};

// Forgot password
export const forgotPassword = async (req, res, next) => {
    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user) {
            throw new Error('There is no user with that email address');
        }
        const resetToken = user.createPasswordResetToken();
        await user.save({ validateBeforeSave: false });

        const resetURL = `${process.env.FRONTEND_URL}/user/resetPassword/${resetToken}`;

        await sendMail({
            email: user.email,
            subject: 'Your password reset token (valid for 10 min)',
            mailGenContent: forgotPasswordMailGenContent(user.name, resetURL)
        });

        res.status(200).json({
            status: 'success',
            message: 'Token sent to email!'
        });
    } catch (err) {
        // Don't leak if user exists or not
        res.status(200).json({
            status: 'success',
            message: 'If a user with that email exists, a token has been sent.'
        });
    }
};

// Reset password
export const resetPassword = async (req, res, next) => {
    try {
        const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');
        const user = await User.findOne({
            passwordResetToken: hashedToken,
            passwordResetExpires: { $gt: Date.now() }
        });

        if (!user) {
            throw new Error('Token is invalid or has expired');
        }

        user.password = req.body.password;
        user.passwordConfirm = req.body.passwordConfirm;
        user.passwordResetToken = undefined;
        user.passwordResetExpires = undefined;
        await user.save();

        createSendToken(user, 200, res);
    } catch (err) {
        res.status(400).json({ status: 'fail', message: err.message });
    }
};

// Get current user details
export const getMe = (req, res) => {
    res.status(200).json({
        status: 'success',
        user: req.user
    });
};