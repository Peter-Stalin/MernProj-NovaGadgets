const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST /api/orders - No authentication needed
router.post('/', async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json(order); // Returns the saved order with _id
  } catch (err) {
    res.status(400).json({ 
      message: err.message,
      // Include validation errors if using Mongoose validation
      errors: err.errors ? Object.keys(err.errors).map(field => ({
        field,
        message: err.errors[field].message
      })) : undefined
    });
  }
});

module.exports = router;