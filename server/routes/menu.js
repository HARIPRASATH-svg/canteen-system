const express = require('express');
const { Op } = require('sequelize');
const MenuItem = require('../models/MenuItem');
const router = express.Router();

// Get all menu items with filter
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    const where = {};
    if (category && category !== 'all') where.category = category;
    if (search) where.name = { [Op.iLike]: `%${search}%` };
    const items = await MenuItem.findAll({ where });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create menu item (admin)
router.post('/', async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update availability/status
router.put('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    await item.update(req.body);
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;

