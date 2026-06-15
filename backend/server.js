// =============================================
//  CARA — Server Entry Point
// =============================================
const mongoose = require('mongoose');
const dotenv   = require('dotenv');
dotenv.config();

const app = require('./server-app');

// ── Database ────────────────────────────────
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/cara')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
