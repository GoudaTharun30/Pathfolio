const express = require('express');
const router = express.Router();
const roadmapController = require('../controllers/roadmapController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/meta', roadmapController.getRoadmapMeta);
router.get('/recommended', authMiddleware, roadmapController.getRecommendedRoadmaps);
router.get('/', roadmapController.getAllRoadmaps);
router.get('/:slug', roadmapController.getRoadmapBySlug);

module.exports = router;
