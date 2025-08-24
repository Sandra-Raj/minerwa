import express from 'express';
import bcrypt from 'bcrypt';
import db from '../../db.js'; // adjust path

const router = express.Router();

router.get('/clear-session', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Session clear error:', err);
    }
    res.clearCookie('connect.sid');
    res.json({ success: true });
  });
});

router.get('/check-session', (req, res) => {
  if (req.session.user) {
    return res.json({ success: true, user: req.session.user });
  }
  return res.status(401).json({ success: false, message: 'Unauthorized' });
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const [rows] = await db.promise().query(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );

    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid username' });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);

    if (!match) {
      return res.status(401).json({ success: false, message: 'Invalid password' });
    }
    // Create session
    req.session.user = {
      id: user.id,
      username: user.username
    };


    // Token auth or session can go here — for now, simple response
    res.json({ success: true, message: 'Login successful' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.status(500).json({ success: false, message: 'Logout failed' });
    }
    res.clearCookie('connect.sid'); // remove cookie
    res.json({ success: true, message: 'Logged out' });
  });
});

export default router;
