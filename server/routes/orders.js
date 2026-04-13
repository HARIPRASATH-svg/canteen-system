const express = require('express');
const { Op } = require('sequelize');
const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const User = require('../models/User');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const router = express.Router();

let rzp = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  rzp = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
}

// Create order & payment
router.post('/', async (req, res) => {
  try {
    const { items, pickupSlot } = req.body;
    let total = 0;
    for (let item of items) {
      const menuItem = await MenuItem.findByPk(item.menuItemId);
      if (!menuItem || !menuItem.available) return res.status(400).json({ error: 'Item unavailable' });
      total += menuItem.price * item.quantity;
    }

    // Generate token e.g. TKN-0001 (daily reset logic later)
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const tokenCount = await Order.count({ where: { createdAt: { [Op.gte]: startOfDay } } });
    const token = `TKN-${String(tokenCount + 1).padStart(4, '0')}`;

    const order = await Order.create({
      userId: req.user.userId, // From middleware
      items,
      totalAmount: total,
      token,
      pickupSlot,
      position: tokenCount + 1
    });

    // Razorpay order (dummy if no keys)
    let razorOrder = { id: 'dummy_order_id' };
    if (rzp) {
      razorOrder = await rzp.orders.create({
        amount: total * 100,
        currency: 'INR',
        receipt: order.id.toString()
      });
    }

    // Socket notify new order
    req.app.get('io').emit('newOrder', { token, position: tokenCount + 1 });

    res.json({ order, razorpay_order_id: razorOrder.id, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user orders
router.get('/my', async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.userId },
      include: [{ model: User, as: 'user', attributes: ['id', 'email', 'studentId'] }],
      order: [['createdAt', 'DESC']]
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update status (staff)
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByPk(req.params.id, {
      include: [{ model: User, as: 'user', attributes: ['id', 'email', 'studentId'] }]
    });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    await order.update({ status });
    req.app.get('io').to(order.token).emit('statusUpdate', { status });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

