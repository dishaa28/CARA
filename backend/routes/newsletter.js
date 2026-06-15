const express  = require('express');
const mongoose = require('mongoose');

const router = express.Router();

// Simple newsletter subscriber schema (inline, no separate file needed)
const Subscriber = mongoose.model('Subscriber', new mongoose.Schema({
  email:     { type: String, required: true, unique: true, lowercase: true, trim: true },
  createdAt: { type: Date, default: Date.now }
}));

// ── POST /api/newsletter ────────────────────
router.post('/', async (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@'))
    return res.status(400).json({ success: false, message: 'Valid email required' });

  try {
    await Subscriber.create({ email });
    res.json({ success: true, message: 'Subscribed successfully!' });
  } catch (err) {
    if (err.code === 11000) {
      // duplicate — don't reveal it's already subscribed
      return res.json({ success: true, message: 'Subscribed successfully!' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
