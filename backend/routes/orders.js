const express = require('express');
const Order   = require('../models/order');
const Product = require('../models/product');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// ── POST /api/orders ────────────────────────
router.post('/', protect, async (req, res) => {
  const { items, shippingAddress, paymentMethod } = req.body;

  if (!items?.length)
    return res.status(400).json({ success: false, message: 'No items in order' });

  try {
    // Fetch real prices from DB (never trust client-side prices)
    const enrichedItems = await Promise.all(
      items.map(async (item) => {
        const product = await Product.findById(item.product);
        if (!product) throw new Error(`Product ${item.product} not found`);
        return {
          product:  product._id,
          name:     product.name,
          image:    product.images[0] || '',
          price:    product.price,
          qty:      Math.max(1, item.qty || 1)
        };
      })
    );

    const subtotal       = enrichedItems.reduce((s, i) => s + i.price * i.qty, 0);
    const shippingCharge = subtotal >= 999 ? 0 : 99; // free shipping above ₹999

    const order = await Order.create({
      user: req.user._id,
      items: enrichedItems,
      shippingAddress,
      paymentMethod: paymentMethod || 'cod',
      subtotal,
      shippingCharge,
      total: subtotal + shippingCharge
    });

    // Reduce stock
    for (const item of enrichedItems) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.qty } });
    }

    res.status(201).json({ success: true, order });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ── GET /api/orders/mine ────────────────────
router.get('/mine', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/orders/:id ─────────────────────
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    // only owner or admin can view
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin')
      return res.status(403).json({ success: false, message: 'Not authorised' });
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── PUT /api/orders/:id/pay (Razorpay callback) ──
router.put('/:id/pay', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    order.isPaid         = true;
    order.paidAt         = Date.now();
    order.status         = 'confirmed';
    order.paymentResult  = {
      razorpay_order_id:   req.body.razorpay_order_id,
      razorpay_payment_id: req.body.razorpay_payment_id,
      status:              'paid'
    };
    await order.save();
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/orders (admin — all orders) ────
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── PUT /api/orders/:id/status (admin) ──────
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
