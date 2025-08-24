import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import productRoutes from './routes/products.js';
import contactRoutes from './routes/contact.js';
import projectRoutes from './routes/projects.js';
import adminRoutes from './routes/admin/admin.js';
import adminProductRoutes from './routes/admin/products.js';
import adminProjects from './routes/admin/projects.js';
import adminMessages from './routes/admin/messages.js';
import db from './db.js';
import session from 'express-session';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false, // set to true if using https
    maxAge: 1000 * 60 * 60 // 1 hour
  }
}));

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use('/api', productRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/admin/products', adminProductRoutes);
app.use('/api/admin/projects', adminProjects);
app.use('/api/admin/messages', adminMessages);
app.use('/api/admin', adminRoutes);
app.use('/images', express.static(path.join(__dirname, 'uploads')));

async function hashAllPlainPasswords() {
  try {
    const [users] = await db.promise().query('SELECT id, password_hash FROM users');

    for (const user of users) {
      const { id, password_hash } = user;

      // Skip already hashed passwords (bcrypt hashes start with $2)
      if (password_hash.startsWith('$2')) {
        continue;
      }

      const hashed = await bcrypt.hash(password_hash, 10);
      await db.promise().query('UPDATE users SET password_hash = ? WHERE id = ?', [hashed, id]);
    }

    console.log('All plain passwords have been hashed');
  } catch (err) {
    console.error('Error hashing passwords:', err);
  }
}

hashAllPlainPasswords().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
