import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import cloudinary from '../config/cloudinary';

const storage = new CloudinaryStorage({
    cloudinary,
    params: async (req, file) => {
        // const allowedFormats = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'image/gif'];

        // if (!allowedFormats.includes(file.mimetype)) {
        //     throw new Error('Unsupported file format');
        // }

        return {
            folder: 'students',
            format: file.mimetype.split('/')[1], // dynamically use the original format
            transformation: [{ width: 300, height: 300, crop: 'limit' }],
        };
    },
});

export const upload = multer({ storage });
