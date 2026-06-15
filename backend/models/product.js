const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  brand:       { type: String, required: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true, min: 0 },
  category:    { type: String, required: true, enum: ['men', 'women', 'accessories', 'shoes'] },
  images:      [{ type: String }],          // array of image URLs
  sizes:       [{ type: String }],          // ['S','M','L','XL','XXL']
  stock:       { type: Number, default: 0 },
  rating:      { type: Number, default: 0, min: 0, max: 5 },
  numReviews:  { type: Number, default: 0 },
  featured:    { type: Boolean, default: false },
  newArrival:  { type: Boolean, default: false },
  createdAt:   { type: Date, default: Date.now }
});

// text search index
productSchema.index({ name: 'text', brand: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
