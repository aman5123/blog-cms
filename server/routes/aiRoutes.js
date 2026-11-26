import express from 'express';
import { aiAssistant, aiStream } from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Protected: Full AI assistant (requires login)
router.post('/assistant', protect, aiAssistant);

// Public: Streaming AI response (SSE) for the AI sidebar panel
router.post('/stream', aiStream);

// Public: Quick AI chat for guest users (limited)
router.post('/chat', async (req, res) => {
  req.body.task = 'chat';
  return aiAssistant(req, res);
});

export default router;
