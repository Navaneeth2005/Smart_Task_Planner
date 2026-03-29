/**
 * Analytics Controller
 * Handles productivity insights and statistics
 */

const AnalyticsService = require('../services/analyticsService');
const HabitService = require('../services/habitService');

const analyticsController = {
    /**
     * Get Dashboard Analytics
     * GET /api/analytics
     */
    async getDashboard(req, res) {
        try {
            const [stats, priorityDist, weeklyPerf, habits] = await Promise.all([
                AnalyticsService.getStats(),
                AnalyticsService.getPriorityDistribution(),
                AnalyticsService.getWeeklyPerformance(),
                HabitService.getAllHabits()
            ]);

            res.json({
                success: true,
                data: {
                    ...stats,
                    priorityDistribution: priorityDist,
                    weeklyPerformance: weeklyPerf,
                    detectedHabits: habits
                }
            });
        } catch (error) {
            console.error('Dashboard analytics error:', error);
            res.status(500).json({ 
                success: false, 
                error: 'Failed to fetch analytics' 
            });
        }
    },

    /**
     * Get Quick Stats (lightweight)
     * GET /api/analytics/stats
     */
    async getStats(req, res) {
        try {
            const stats = await AnalyticsService.getStats();
            res.json({
                success: true,
                ...stats
            });
        } catch (error) {
            console.error('Stats error:', error);
            res.status(500).json({ 
                success: false, 
                error: 'Failed to fetch stats' 
            });
        }
    },

    /**
     * Get Performance Data
     * GET /api/analytics/performance
     */
    async getPerformance(req, res) {
        try {
            const performance = await AnalyticsService.getWeeklyPerformance();
            res.json({
                success: true,
                ...performance
            });
        } catch (error) {
            console.error('Performance error:', error);
            res.status(500).json({ 
                success: false, 
                error: 'Failed to fetch performance data' 
            });
        }
    }
};

module.exports = analyticsController;
