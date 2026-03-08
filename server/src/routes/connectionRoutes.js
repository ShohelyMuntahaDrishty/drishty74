import { Router } from 'express';
import {
  respondConnectionRequest,
  sendConnectionRequest,
  suggestedConnections
} from '../controllers/connectionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/', protect, sendConnectionRequest);
router.patch('/:id/respond', protect, respondConnectionRequest);
router.get('/suggested/list', protect, suggestedConnections);

export default router;
