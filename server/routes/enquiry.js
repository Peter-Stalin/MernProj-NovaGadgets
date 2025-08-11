// server/routes/enquiry.js
const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');

// Submit enquiry form
router.post('/', async (req, res) => {
  try {
    const enquiry = new Enquiry(req.body);
    await enquiry.save();
    res.status(201).json({ 
      success: true, 
      message: 'Thank you for your enquiry!', 
      data: enquiry 
    });
  } catch (err) {
    res.status(400).json({ 
      success: false, 
      message: err.message,
      errors: err.errors 
    });
  }
});

module.exports = router;