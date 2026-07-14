require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const equipmentRoutes = require('./routes/equipment');
const quoteRoutes = require('./routes/quotes');
const adminRoutes = require('./routes/admin');

const app = express();

// --- Database ---
connectDB();

// --- Middleware ---
app.use(express.json());

// Only allow requests from your actual frontend domain(s), listed in .env
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '').split(',').map(o => o.trim());
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow tools like curl/Postman (no origin header) and any listed origin
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    }
  })
);

// --- Routes ---
app.use('/api/equipment', equipmentRoutes);
app.use('/api/quotes', quoteRoutes);
app.use('/api/admin', adminRoutes);

// Simple health check — useful to confirm the server is up after deploying
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// --- Start server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
