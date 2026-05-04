require('dotenv').config();
const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');

const app = express();

// ── MIDDLEWARE ──
app.use(cors());
app.use(express.json());
app.use(express.static('../www')); // serve Cordova frontend

// ── ROUTES ──
//app.use('/api/auth',     require('./routes/auth'));
app.use('/api/patients', require('./routes/patients'));

// ── HEALTH CHECK ──
app.get('/api/ping', (_, res) => res.json({ status: 'ok', time: new Date() }));

// ── DB + START ──
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(process.env.PORT || 3000, '0.0.0.0', () => {
      console.log(`🚀 MediScan backend running on port ${process.env.PORT || 3000}`);
      console.log(`   Local:   http://localhost:${process.env.PORT || 3000}`);
      console.log(`   Network: http://<your-ip>:${process.env.PORT || 3000}`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });