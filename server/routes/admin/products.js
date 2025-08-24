import express from 'express';
import db from '../../db.js';
const router = express.Router();

// GET all unique products for admin (grouped by product.id)
router.get('/', async (req, res) => {
  try {
    const [products] = await db.promise().query(`
      SELECT p.id, p.name, p.category, p.description, 
             MIN(pi.image_url) AS thumbnail
      FROM products p
      LEFT JOIN product_images pi ON p.id = pi.product_id
      GROUP BY p.id, p.name, p.category, p.description
      ORDER BY p.id DESC;
    `);
    res.json(products);
  } catch (err) {
    console.error('Admin fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch admin products' });
  }
});

// GET single product by ID (including all images)
router.get('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const [[product]] = await db.promise().query('SELECT * FROM products WHERE id = ?', [id]);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const [images] = await db.promise().query(
      'SELECT image_url FROM product_images WHERE product_id = ?',
      [id]
    );

    res.json({ ...product, images: images.map(img => img.image_url) });
  } catch (err) {
    console.error('Error fetching product by ID:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// UPDATE product
router.put('/:id', async (req, res) => {
  const { name, description, category } = req.body;

  try {
    await db.promise().query(
      'UPDATE products SET name = ?, description = ?, category = ? WHERE id = ?',
      [name, description, category, req.params.id]
    );

    res.json({ success: true });
  } catch (err) {
    console.error('Error updating product:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE product and its images
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await db.promise().query('DELETE FROM product_images WHERE product_id = ?', [id]);
    await db.promise().query('DELETE FROM products WHERE id = ?', [id]);

    res.json({ success: true });
  } catch (err) {
    console.error('Delete failed:', err);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

export default router;
