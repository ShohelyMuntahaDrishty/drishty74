import { Router } from 'express';
import { applyJob, createJob, deleteJob, listJobs } from '../controllers/jobController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', listJobs);
router.post('/', protect, createJob);
router.post('/:id/apply', protect, applyJob);
router.delete('/:id', protect, deleteJob);

export default router;
