const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  items: [{
    product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name:     String,
    image:    String,
    price:    Number,
    qty:      { type: Number, default: 1 }
  }],

  shippingAddress: {
    fullName: String,
    address:  String,
    city:     String,
    pincode:  String,
    phone:    String
  },

  paymentMethod:   { type: String, enum: ['razorpay', 'cod'], default: 'cod' },
  paymentResult:   { razorpay_order_id: String, razorpay_payment_id: String, status: String },
  isPaid:          { type: Boolean, default: false },
  paidAt:          Date,

  subtotal:        { type: Number, required: true },
  shippingCharge:  { type: Number, default: 0 },
  total:           { type: Number, required: true },

  status: {
    type: String,
    enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
