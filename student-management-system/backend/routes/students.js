const express = require('express');
const mysql = require('mysql2/promise');
const router = express.Router();

// Assume global pool from app (passed via middleware or module)
let pool;

// GET /api/students
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM students ORDER BY id DESC');
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/students
router.post('/', async (req, res) => {
  const { name, email, age, course } = req.body;
  if (!name || !email || age < 18 || !course) {
    return res.status(400).json({ error: 'Invalid input' });
  }
  try {
    await pool.execute(
      'INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)',
      [name, email, age, course]
    );
    res.status(201).json({ success: true });
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: 'Email already exists' });
    } else {
      res.status(500).json({ error: e.message });
    }
  }
});


// PUT /api/students/:id - Update
router.put('/:id', async (req, res) => {
  const { name, email, age, course } = req.body;
  if (!name || !email || age < 18 || !course) {
    return res.status(400).json({ error: 'Invalid input' });
  }
  try {
    const [result] = await pool.execute(
      'UPDATE students SET name = ?, email = ?, age = ?, course = ? WHERE id = ?',
      [name, email, age, course, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ success: true });
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') {
      res.status(400).json({ error: 'Email already exists' });
    } else {
      res.status(500).json({ error: e.message });
    }
  }
});

// DELETE /api/students/:id
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM students WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


module.exports = { router, setPool: (p) => pool = p };

