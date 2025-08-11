


// corecting.................................
const express = require('express');
const Cart = require('../models/Cart');
const router = express.Router();

// GET - Get the first cart (or create if none exists)
router.get('/', async (req, res) => {
  try {
    let cart = await Cart.findOne();
    if (!cart) {
      cart = await Cart.create({ items: [] });
    }
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST - Update cart items
router.post('/', async (req, res) => {
  try {
    let cart = await Cart.findOne();
    if (!cart) {
      cart = await Cart.create({ items: req.body.items });
    } else {
      cart.items = req.body.items;
      cart.updatedAt = new Date();
      await cart.save();
    }
    res.json(cart);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE - Clear all items from cart
router.delete('/', async (req, res) => {
  try {
    let cart = await Cart.findOne();
    if (cart) {
      cart.items = [];
      await cart.save();
    }
    res.json({ message: 'Cart cleared' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

