const express = require('express');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// Protected route
router.get('/protected', authMiddleware, (req, res) => {
  res.json({ 
    message: `Welcome ${req.user.email}!`,
    data: 'This is sensitive information accessible only with valid token',
    timestamp: new Date().toISOString()
  });
});

// Public route (no auth needed)
router.get('/public', (req, res) => {
  res.json({ 
    message: 'This is a public route',
    info: 'Anyone can access this'
  });
});

module.exports = router;