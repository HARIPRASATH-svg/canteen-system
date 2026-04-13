// Admin routes stub
const express = require('express');
const router = express.Router();

router.get('/dashboard', (req, res) => {
  res.json({ message: 'Admin dashboard data' });
});

router.get('/analytics', (req, res) => {
  res.json({ message: 'Analytics data' });
});

module.exports = router;

