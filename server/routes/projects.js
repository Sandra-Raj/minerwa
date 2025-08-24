import express from 'express';
import db from '../db.js';

const router = express.Router();

// GET /api/projects
router.get('/', async (req, res) => {
  try {
    // Get all projects with a sample image (thumbnail)
    const [rows] = await db.promise().query(`
      SELECT p.id, p.project_name, p.project_title, p.contractor_name, 
             p.consultant_name, p.contract_value, p.created_at,
             MIN(pi.image_url) AS thumbnail
      FROM projects p
      LEFT JOIN project_images pi ON p.id = pi.project_id
      GROUP BY p.id, p.project_name, p.project_title, p.contractor_name, 
               p.consultant_name, p.contract_value, p.created_at
      ORDER BY p.id ASC;
    `);

    res.json(rows); // Send as flat array
  } catch (err) {
    console.error('Error fetching projects:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// GET /api/projects/:id/images
router.get('/:id/images', async (req, res) => {
  const { id } = req.params;

  try {
    const [images] = await db.promise().query(
      'SELECT image_url FROM project_images WHERE project_id = ?',
      [id]
    );

    res.json(images.map(row => row.image_url));
  } catch (err) {
    console.error('Error fetching project images:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
