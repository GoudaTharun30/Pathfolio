const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');
const authMiddleware = require('../middleware/authMiddleware');
const { aiRateLimiter } = require('../middleware/rateLimiters');

router.get('/', authMiddleware, resumeController.getResume);
router.post('/save', authMiddleware, resumeController.saveResume);
router.post('/ai-customize', authMiddleware, aiRateLimiter, resumeController.aiCustomizeResume);
router.post('/ats-optimize', authMiddleware, aiRateLimiter, resumeController.atsOptimizeResume);

module.exports = router;
