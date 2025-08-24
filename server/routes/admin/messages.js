import express from 'express';
import db from '../../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [messages] = await db.promise().query('SELECT * FROM contact_messages ORDER BY submitted_at DESC');
    res.json(messages);
  } catch (err) {
    console.error('Error fetching messages:', err);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

export default router;
