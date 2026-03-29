/**
 * Analytics Routes
 */

const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

// GET /api/analytics - Full dashboard analytics
router.get('/', analyticsController.getDashboard);

// GET /api/analytics/stats - Quick stats
router.get('/stats', analyticsController.getStats);

// GET /api/analytics/performance - Performance data
router.get('/performance', analyticsController.getPerformance);

module.exports = router;
