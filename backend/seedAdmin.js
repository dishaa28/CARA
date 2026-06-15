// =============================================
//  CARA — Seed an Admin User
//  Run once:  node seedAdmin.js
// =============================================
const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/user');

const ADMIN = {
  name:     'Admin',
  email:    process.env.ADMIN_EMAIL    || 'admin@cara.com',
  password: process.env.ADMIN_PASSWORD || 'admin123',
  role:     'admin'
};

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/cara')
  .then(async () => {
    const existing = await User.findOne({ email: ADMIN.email });
    if (existing) {
      existing.role = 'admin';
      existing.password = ADMIN.password;   // re-hashed by pre-save hook
      await existing.save();
      console.log(`✅ Admin updated: ${ADMIN.email}`);
    } else {
      await User.create(ADMIN);
      console.log(`✅ Admin created: ${ADMIN.email}  (password: ${ADMIN.password})`);
    }
    console.log('⚠️  Change the password after first login in production.');
    process.exit(0);
  })
  .catch(err => { console.error('❌', err.message); process.exit(1); });
