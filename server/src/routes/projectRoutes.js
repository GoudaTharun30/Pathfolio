const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const authMiddleware = require('../middleware/authMiddleware');
const optionalAuth = require('../middleware/optionalAuth');

// Public read routes (merge user progress when authenticated)
router.get('/', optionalAuth, projectController.getRecommendedProjects);
router.get('/recommendations', optionalAuth, projectController.getRecommendedProjects);
router.get('/recommended', optionalAuth, projectController.getRecommendedWithScores);
router.get('/for-roadmap/:slug', optionalAuth, projectController.getProjectsForRoadmap);

// Authenticated progress summary & write routes
router.get('/progress', authMiddleware, projectController.getProgressSummary);
router.post('/complete', authMiddleware, projectController.completeProject);

router.post('/:slug/start', authMiddleware, projectController.startProject);
router.patch('/:slug/progress', authMiddleware, projectController.updateProjectProgress);
router.post('/:slug/complete', authMiddleware, projectController.completeProject);
router.post('/:slug/reopen', authMiddleware, projectController.reopenProject);

// Public detail route (must come after static paths like /progress, /recommended)
router.get('/:id', optionalAuth, projectController.getProjectById);

module.exports = router;
