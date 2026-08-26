import express from 'express';
import { getCurrentLayout, saveLayout, resetLayout } from '../controllers/layoutController.js';
import { getDBStatus } from '../config/db.js';

const router = express.Router();

router.get('/current', getCurrentLayout);
router.post('/', saveLayout);
router.post('/reset', resetLayout);

router.get('/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    database: getDBStatus() ? 'connected (MongoDB)' : 'fallback (Local JSON)'
  });
});

export default router;
