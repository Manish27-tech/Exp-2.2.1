const express = require('express');
const mongoose = require('mongoose');
const logger = require('./middleware/logger');
const app = express();

// Built-in middleware
app.use(express.json());

// Custom logging middleware (applied to all routes)
app.use(logger);

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/middleware_demo')
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.log('❌ MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/dashboard', require('./routes/dashboard'));

// Test route (no middleware needed)
app.get('/', (req, res) => {
  res.json({ 
    message: 'Middleware Demo API is running',
    endpoints: {
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      protected: 'GET /api/dashboard/protected (requires token)',
      public: 'GET /api/dashboard/public'
    }
  });
});

// 404 handler - for routes that don't exist
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));