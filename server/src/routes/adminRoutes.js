import { Router } from 'express';
import { adminJobs, blockUser, deleteUser, getAllUsers } from '../controllers/adminController.js';
import { adminOnly, protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect, adminOnly);
router.get('/users', getAllUsers);
router.patch('/users/:id/block', blockUser);
router.delete('/users/:id', deleteUser);
router.get('/jobs', adminJobs);

export default router;
