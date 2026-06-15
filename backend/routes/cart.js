const express = require('express');
const Product = require('../models/product');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/sync', protect, async (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items)) return res.status(400).json({ success: false, message: 'Items required' });

    const enriched = await Promise.all(
      items.map(async ({ id, qty }) => {
        const product = await Product.findById(id);
        if (!product) return null;
        return {
          product: product._id,
          name:    product.name,
          image:   product.images[0] || '',
          price:   product.price,
          qty:     Math.max(1, parseInt(qty) || 1)
        };
      })
    );

    res.json({ success: true, items: enriched.filter(Boolean) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;