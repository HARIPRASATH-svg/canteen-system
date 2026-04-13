const express = require('express');
const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const router = express.Router();
const io = require('../../server').io; // Wait, fix later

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
      const menuItem = await MenuItem.findById(item.menuItemId);
      if (!menuItem.available) return res.status(400).json({ error: 'Item unavailable' });
      total += menuItem.price * item.quantity;
    }

    // Generate token e.g. TKN-0001 (daily reset logic later)
    const tokenCount = await Order.countDocuments({ createdAt: { $gte: new Date().setHours(0,0,0,0) } });
    const token = `TKN-${String(tokenCount + 1).padStart(4, '0')}`;

    const order = new Order({ 
      userId: req.user.userId, // From middleware
      items, 
      totalAmount: total,
      token,
      pickupSlot 
    });
    await order.save();

    // Razorpay order (dummy if no keys)
    let razorOrder = { id: 'dummy_order_id' };
    if (rzp) {
      razorOrder = await rzp.orders.create({
        amount: total * 100,
        currency: 'INR',
        receipt: order._id.toString()
      });
    }

    // Socket notify new order
    // io.emit('newOrder', { token, position: tokenCount + 1 });

    res.json({ order, razorpay_order_id: razorOrder.id, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user orders
router.get('/my', async (req, res) => {
  const orders = await Order.find({ userId: req.user.userId }).populate('items.menuItemId').sort({ createdAt: -1 });
  res.json(orders);
});

// Update status (staff)
router.put('/:id/status', async (req, res) => {
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate('items.menuItemId');
  // io.to(order.token).emit('statusUpdate', { status });
  res.json(order);
});

module.exports = router;

