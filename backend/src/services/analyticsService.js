/**
 * Analytics Service
 * Generates productivity insights and statistics
 */

const db = require('../config/database');

class AnalyticsService {
    /**
     * Get overall task statistics
     * @returns {Promise<Object>} Analytics data
     */
    static async getStats() {
        try {
            const [total, completed, pending, highPriority, habits, weekly] = await Promise.all([
                db.query('SELECT COUNT(*) FROM tasks'),
                db.query("SELECT COUNT(*) FROM tasks WHERE status = 'completed'"),
                db.query("SELECT COUNT(*) FROM tasks WHERE status = 'pending'"),
                db.query("SELECT COUNT(*) FROM tasks WHERE priority = 'High' AND status = 'pending'"),
                db.query('SELECT COUNT(*) FROM tasks WHERE is_habit = true'),
                db.query("SELECT COUNT(*) FROM tasks WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'")
            ]);

            const totalNum = parseInt(total.rows[0].count);
            const completedNum = parseInt(completed.rows[0].count);
            const productivityScore = totalNum > 0 
                ? Math.round((completedNum / totalNum) * 100) 
                : 0;

            return {
                total: totalNum,
                completed: completedNum,
                pending: parseInt(pending.rows[0].count),
                highPriority: parseInt(highPriority.rows[0].count),
                habits: parseInt(habits.rows[0].count),
                weekly: parseInt(weekly.rows[0].count),
                productivityScore
            };
        } catch (error) {
            console.error('Analytics error:', error);
            return {
                total: 0,
                completed: 0,
                pending: 0,
                highPriority: 0,
                habits: 0,
                weekly: 0,
                productivityScore: 0
            };
        }
    }

    /**
     * Get priority distribution for charts
     * @returns {Promise<Object>} Priority breakdown
     */
    static async getPriorityDistribution() {
        try {
            const result = await db.query(`
                SELECT priority, COUNT(*) as count 
                FROM tasks 
                GROUP BY priority
            `);
            
            const distribution = { High: 0, Medium: 0, Low: 0, Overdue: 0 };
            result.rows.forEach(row => {
                distribution[row.priority] = parseInt(row.count);
            });
            return distribution;
        } catch (error) {
            console.error('Priority distribution error:', error);
            return { High: 0, Medium: 0, Low: 0, Overdue: 0 };
        }
    }

    /**
     * Get weekly performance data
     * @returns {Promise<Object>} Weekly stats
     */
    static async getWeeklyPerformance() {
        try {
            const result = await db.query(`
                SELECT 
                    COUNT(*) as total,
                    SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
                    SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending
                FROM tasks 
                WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
            `);

            const data = result.rows[0];
            const total = parseInt(data.total);
            const completed = parseInt(data.completed);
            
            let level = 'N/A';
            let levelClass = 'secondary';
            
            if (total > 0) {
                const rate = completed / total;
                if (rate >= 0.8) {
                    level = 'Excellent';
                    levelClass = 'success';
                } else if (rate >= 0.6) {
                    level = 'Good';
                    levelClass = 'primary';
                } else if (rate >= 0.4) {
                    level = 'Average';
                    levelClass = 'warning';
                } else {
                    level = 'Needs Improvement';
                    levelClass = 'danger';
                }
            }

            return {
                total,
                completed,
                pending: parseInt(data.pending),
                level,
                levelClass,
                percentage: total > 0 ? Math.round((completed / total) * 100) : 0
            };
        } catch (error) {
            console.error('Weekly performance error:', error);
            return { total: 0, completed: 0, pending: 0, level: 'N/A', percentage: 0 };
        }
    }
}

module.exports = AnalyticsService;
