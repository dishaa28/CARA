const express  = require('express');
const Product  = require('../models/product');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// ── GET /api/products ───────────────────────
// Query params: ?category=men&featured=true&newArrival=true&search=shirt&page=1&limit=8
router.get('/', async (req, res) => {
  try {
    const { category, featured, newArrival, search, page = 1, limit = 8 } = req.query;
    const filter = {};

    if (category)   filter.category   = category;
    if (featured)   filter.featured   = featured === 'true';
    if (newArrival) filter.newArrival  = newArrival === 'true';
    if (search)     filter.$text      = { $search: search };

    const skip     = (parseInt(page) - 1) * parseInt(limit);
    const total    = await Product.countDocuments(filter);
    const products = await Product.find(filter).skip(skip).limit(parseInt(limit)).sort({ createdAt: -1 });

    res.json({
      success: true,
      products,
      page:       parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
      total
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/products/:id ───────────────────
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/products (admin only) ─────────
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, product });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ── PUT /api/products/:id (admin only) ──────
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, product });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ── DELETE /api/products/:id (admin only) ───
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
