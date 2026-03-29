/**
 * Habit Detection Service
 * Identifies recurring tasks as habits
 */

const db = require('../config/database');

class HabitService {
    static HABIT_THRESHOLD = 3; // Times a task must repeat to be considered a habit
    
    /**
     * Check if a task title has been repeated enough times to be a habit
     * @param {string} title - Task title
     * @returns {Promise<boolean>} True if it's a habit
     */
    static async detect(title) {
        try {
            const result = await db.query(
                'SELECT COUNT(*) as count FROM tasks WHERE LOWER(title) = LOWER($1)',
                [title]
            );
            return parseInt(result.rows[0].count) >= this.HABIT_THRESHOLD;
        } catch (error) {
            console.error('Habit detection error:', error);
            return false;
        }
    }
    
    /**
     * Get all habits (tasks repeated 3+ times)
     * @returns {Promise<Array>} List of habit tasks
     */
    static async getAllHabits() {
        try {
            const result = await db.query(`
                SELECT title, COUNT(*) as count 
                FROM tasks 
                GROUP BY title 
                HAVING COUNT(*) >= $1
                ORDER BY count DESC
            `, [this.HABIT_THRESHOLD]);
            return result.rows;
        } catch (error) {
            console.error('Get habits error:', error);
            return [];
        }
    }
}

module.exports = HabitService;
