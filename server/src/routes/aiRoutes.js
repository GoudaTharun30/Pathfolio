const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const authMiddleware = require('../middleware/authMiddleware');
const { aiRateLimiter } = require('../middleware/rateLimiters');

router.post('/chat', authMiddleware, aiRateLimiter, aiController.chatWithAi);

module.exports = router;
