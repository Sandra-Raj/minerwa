import express from 'express';
import db from '../../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [projects] = await db.promise().query('SELECT * FROM projects ORDER BY created_at DESC');
    res.json(projects);
  } catch (err) {
    console.error('Error fetching projects:', err);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

export default router;
