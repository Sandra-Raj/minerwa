import express from 'express';
import db from '../db.js';
const router = express.Router();

// GET /api/products/accessories
router.get('/accessories', (req, res) => {
  const sql = `
    SELECT p.id, p.name, p.category, p.description, 
           MIN(pi.image_url) AS image_url
    FROM products p
    LEFT JOIN product_images pi ON p.id = pi.product_id
    WHERE p.category = 'accessory'
    GROUP BY p.id, p.name, p.category, p.description
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result);
  });
});

// GET /api/products/glass
router.get('/glass', (req, res) => {
  const sql = `
    SELECT p.id, p.name, p.category, p.description, 
           MIN(pi.image_url) AS image_url
    FROM products p
    LEFT JOIN product_images pi ON p.id = pi.product_id
    WHERE p.category = 'glass'
    GROUP BY p.id, p.name, p.category, p.description
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result);
  });
});

// GET /api/product/images/:id
router.get('/product/images/:id', (req, res) => {
  const sql = `SELECT image_url FROM product_images WHERE product_id = ?`;

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err });

    const imageUrls = result.map(row => row.image_url);
    res.json(imageUrls);
  });
});

export default router;
