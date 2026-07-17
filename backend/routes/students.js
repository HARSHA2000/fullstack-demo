const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all students
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM students ORDER BY id DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET single student by id
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Student not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST create a new student
router.post('/', async (req, res) => {
    const { name, course, email } = req.body;
    if (!name || !course || !email) {
        return res.status(400).json({ error: 'name, course and email are required' });
    }
    try {
        const [result] = await db.query(
            'INSERT INTO students (name, course, email) VALUES (?, ?, ?)',
            [name, course, email]
        );
        res.status(201).json({ id: result.insertId, name, course, email });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT update an existing student
router.put('/:id', async (req, res) => {
    const { name, course, email } = req.body;
    try {
        await db.query(
            'UPDATE students SET name = ?, course = ?, email = ? WHERE id = ?',
            [name, course, email, req.params.id]
        );
        res.json({ id: req.params.id, name, course, email });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE a student
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM students WHERE id = ?', [req.params.id]);
        res.json({ message: 'Student deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
