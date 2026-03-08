import { Router } from 'express';
import { getProfile, recentAlumni, updateProfile } from '../controllers/profileController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/me', protect, getProfile);
router.put('/me', protect, updateProfile);
router.get('/recent-alumni', recentAlumni);

export default router;
