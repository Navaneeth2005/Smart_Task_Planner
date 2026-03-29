/**
 * Task Controller
 * Handles all task CRUD operations
 */

const db = require('../config/database');
const PriorityService = require('../services/priorityService');
const HabitService = require('../services/habitService');

const taskController = {
    /**
     * Get All Tasks
     * GET /api/tasks
     */
    async getAll(req, res) {
        try {
            const result = await db.query(`
                SELECT * FROM tasks 
                ORDER BY 
                    CASE WHEN status = 'completed' THEN 1 ELSE 0 END,
                    deadline ASC
            `);

            res.json({
                success: true,
                tasks: result.rows,
                count: result.rows.length
            });
        } catch (error) {
            console.error('Get tasks error:', error);
            res.status(500).json({ 
                success: false, 
                error: 'Failed to fetch tasks' 
            });
        }
    },

    /**
     * Get Single Task
     * GET /api/tasks/:id
     */
    async getOne(req, res) {
        try {
            const { id } = req.params;
            
            const result = await db.query(
                'SELECT * FROM tasks WHERE id = $1',
                [id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({ 
                    success: false, 
                    error: 'Task not found' 
                });
            }

            res.json({
                success: true,
                task: result.rows[0]
            });
        } catch (error) {
            console.error('Get task error:', error);
            res.status(500).json({ 
                success: false, 
                error: 'Failed to fetch task' 
            });
        }
    },

    /**
     * Create New Task
     * POST /api/tasks
     */
    async create(req, res) {
        try {
            const { title, description, deadline } = req.body;

            // Validation
            if (!title || !deadline) {
                return res.status(400).json({ 
                    success: false, 
                    error: 'Title and deadline are required' 
                });
            }

            // Smart priority calculation
            const priority = PriorityService.calculate(deadline);
            
            // Check for habit
            const isHabit = await HabitService.detect(title);

            const result = await db.query(
                `INSERT INTO tasks (title, description, deadline, priority, is_habit) 
                 VALUES ($1, $2, $3, $4, $5) 
                 RETURNING *`,
                [title, description || '', deadline, priority, isHabit]
            );

            res.status(201).json({
                success: true,
                message: 'Task created successfully',
                task: result.rows[0]
            });
        } catch (error) {
            console.error('Create task error:', error);
            res.status(500).json({ 
                success: false, 
                error: 'Failed to create task' 
            });
        }
    },

    /**
     * Update Task
     * PUT /api/tasks/:id
     */
    async update(req, res) {
        try {
            const { id } = req.params;
            const { status, title, description, deadline } = req.body;

            // Build dynamic update query
            const updates = [];
            const values = [];
            let paramCount = 1;

            if (status) {
                updates.push(`status = $${paramCount++}`);
                values.push(status);
                
                if (status === 'completed') {
                    updates.push(`completed_at = CURRENT_TIMESTAMP`);
                }
            }

            if (title) {
                updates.push(`title = $${paramCount++}`);
                values.push(title);
            }

            if (description !== undefined) {
                updates.push(`description = $${paramCount++}`);
                values.push(description);
            }

            if (deadline) {
                updates.push(`deadline = $${paramCount++}`);
                values.push(deadline);
                
                // Recalculate priority if deadline changes
                const newPriority = PriorityService.calculate(deadline);
                updates.push(`priority = $${paramCount++}`);
                values.push(newPriority);
            }

            updates.push(`updated_at = CURRENT_TIMESTAMP`);
            values.push(id);

            const result = await db.query(
                `UPDATE tasks SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`,
                values
            );

            if (result.rows.length === 0) {
                return res.status(404).json({ 
                    success: false, 
                    error: 'Task not found' 
                });
            }

            res.json({
                success: true,
                message: 'Task updated successfully',
                task: result.rows[0]
            });
        } catch (error) {
            console.error('Update task error:', error);
            res.status(500).json({ 
                success: false, 
                error: 'Failed to update task' 
            });
        }
    },

    /**
     * Delete Task
     * DELETE /api/tasks/:id
     */
    async delete(req, res) {
        try {
            const { id } = req.params;

            const result = await db.query(
                'DELETE FROM tasks WHERE id = $1 RETURNING id',
                [id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({ 
                    success: false, 
                    error: 'Task not found' 
                });
            }

            res.json({
                success: true,
                message: 'Task deleted successfully'
            });
        } catch (error) {
            console.error('Delete task error:', error);
            res.status(500).json({ 
                success: false, 
                error: 'Failed to delete task' 
            });
        }
    }
};

module.exports = taskController;
