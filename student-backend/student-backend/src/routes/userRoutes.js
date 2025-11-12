// src/routes/userRoutes.js

import express from 'express';
import {
    signup,
    login,
    logout,
    protect,
    forgotPassword,
    resetPassword,
    updatePassword,
    updateMe,
    getMe
} from '../controllers/authController.js';
import { getMyAccomodation } from '../controllers/propertyController.js';
import { uploadUserPhoto } from '../utils/ImagekitIO.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/logout', logout);
router.post('/forgotPassword', forgotPassword);
router.patch('/resetPassword/:token', resetPassword);

// --- Protected Routes ---
router.use(protect);

router.get('/me', getMe);
router.patch('/updateMyPassword', updatePassword);
router.patch('/updateMe', uploadUserPhoto, updateMe);

router.get('/myAccommodation', getMyAccomodation);

export default router;