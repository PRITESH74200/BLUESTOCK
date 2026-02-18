import { Router } from 'express';
import { syncDailyScores } from '../controllers/syncController.js';

const router = Router();

// In production, add authMiddleware here
router.post('/daily-scores', syncDailyScores);

export default router;
