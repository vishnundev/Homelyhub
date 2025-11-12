// src/utils/ImagekitIO.js

import ImageKit from 'imagekit';
import multer from 'multer';
import dotenv from 'dotenv';

// Load environment variables right here to ensure they are available
dotenv.config();

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLICKEY,
    privateKey: process.env.IMAGEKIT_PRIVATEKEY,
    urlEndpoint: process.env.IMAGEKIT_URLENDPOINT
});

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

export const uploadUserPhoto = upload.single('avatar');
export const uploadPropertyImages = upload.array('images', 10);

export default imagekit;