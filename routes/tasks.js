const express = require('express');
const { body, validationResult } = require('express-validator');
const Task = require('../models/Task');
const router = express.Router();

/**
 * @route   GET /api/tasks
 * @desc    List all tasks
 * @query   completed, priority, page, limit
 */
router.get('/', async (req, res, next) => {
  try {
    const { completed, priority, page = 1, limit = 10 } = req.query;
    const filters = {};
    if (completed !== undefined) filters.completed = completed === 'true';
    if (priority) filters.priority = parseInt(priority, 10);

    const tasks = await Task.findAll(filters, { page: parseInt(page, 10), limit: parseInt(limit, 10) });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

/**
 * @route   POST /api/tasks
 * @desc    Create a new task
 */
router.post(
  '/',
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('priority').optional().isInt({ min: 1, max: 5 }).withMessage('Priority must be 1-5'),
    body('due_date').optional().isISO8601().toDate().withMessage('Invalid due date'),
  ],
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const task = await Task.create(req.body);
      res.status(201).json(task);
    } catch (err) {
      next(err);
    }
  }
);

/**
 * @route   GET /api/tasks/:id
 * @desc    Get single task
 */
router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

/**
 * @route   PUT /api/tasks/:id
 * @desc    Update task
 */
router.put('/:id', async (req, res, next) => {
  try {
    const task = await Task.update(req.params.id, req.body);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Delete task
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const success = await Task.remove(req.params.id);
    if (!success) return res.status(404).json({ error: 'Task not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;