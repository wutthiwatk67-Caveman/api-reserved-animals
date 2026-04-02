const express = require('express');
const router = express.Router();
const db = require('../db');

// GET: ดึงข้อมูลสัตว์สงวนทั้งหมด
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM reserved_animals');
        res.json(rows);
    } catch (err) {
        console.error('Database query error:', err);
        res.status(500).json({ error: 'Internal Server Error', details: err.message });
    }
});

// GET: ดึงข้อมูลสัตว์สงวนตาม ID (เผื่อใช้ในหน้ารายละเอียดของแอป Flutter)
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query('SELECT * FROM reserved_animals WHERE id = ?', [id]);
        
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Animal not found' });
        }
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;