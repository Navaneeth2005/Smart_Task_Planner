/**
 * Task Routes
 */

const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// GET /api/tasks - Get all tasks
router.get('/', taskController.getAll);

// GET /api/tasks/:id - Get single task
router.get('/:id', taskController.getOne);

// POST /api/tasks - Create new task
router.post('/', taskController.create);

// PUT /api/tasks/:id - Update task
router.put('/:id', taskController.update);

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', taskController.delete);

module.exports = router;
