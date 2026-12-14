const db = require('../config/db');

// CREATE TASK
exports.createTask = (req, res) => {
    const { title, description, priority, status, due_date } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            message: 'Task title is required'
        });
    }

    const sql = `
        INSERT INTO tasks
        (user_id, title, description, priority, status, due_date)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    const values = [
        req.user.id,
        title.trim(),
        description || null,
        priority || 'Medium',
        status || 'Pending',
        due_date || null
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to create task',
                error: err.message
            });
        }

        res.status(201).json({
            message: 'Task created successfully!',
            taskId: result.insertId
        });
    });
};


// GET ALL TASKS
exports.getTasks = (req, res) => {

    const sql = `
        SELECT * FROM tasks
        WHERE user_id = ?
        ORDER BY created_at DESC
    `;

    db.query(sql, [req.user.id], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to fetch tasks'
            });
        }

        res.json(results);
    });
};


// UPDATE TASK
exports.updateTask = (req, res) => {

    const { title, description, priority, status, due_date } = req.body;

    const sql = `
        UPDATE tasks
        SET title = ?,
            description = ?,
            priority = ?,
            status = ?,
            due_date = ?
        WHERE id = ? AND user_id = ?
    `;

    const values = [
        title,
        description || null,
        priority,
        status,
        due_date || null,
        req.params.id,
        req.user.id
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to update task'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json({
            message: 'Task updated successfully!'
        });
    });
};


// DELETE TASK
exports.deleteTask = (req, res) => {

    const sql = `
        DELETE FROM tasks
        WHERE id = ? AND user_id = ?
    `;

    db.query(sql, [req.params.id, req.user.id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Failed to delete task'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json({
            message: 'Task deleted successfully!'
        });
    });
};