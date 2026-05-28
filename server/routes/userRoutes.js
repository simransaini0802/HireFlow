import express from 'express';
import { getUserProfile, updateProfile, uploadResume } from '../controllers/userController.js';
import { authenticateUser } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/profile', authenticateUser, getUserProfile);
router.put('/profile', authenticateUser, updateProfile);
router.post('/upload-resume', authenticateUser, upload.single('resume'), uploadResume);

export default router;
