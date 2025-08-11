const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  // Basic Product Info
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Product description is required']
  },
  
  // Pricing & Inventory
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: [0, 'Price must be at least 0'],
    set: val => Math.round(val * 100) / 100 // Ensures 2 decimal places
  },
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'Stock cannot be negative']
  },
  
  // Media
  images: [{
    type: String,
    required: [true, 'At least one image is required']
  }],
  
  // Categorization
  category: {
    type: String,
    required: [true, 'Product category is required'],
    enum: {
      values: ['electronics', 'cameras', 'laptops', 'accessories', 'headphones'],
      message: 'Please select a valid category'
    }
  },
  
  // Additional Fields
  brand: {
    type: String,
    required: [true, 'Brand name is required']
  },
  ratings: {
    type: Number,
    default: 0,
    min: [0, 'Rating must be at least 0'],
    max: [5, 'Rating cannot exceed 5']
  },
  numOfReviews: {
    type: Number,
    default: 0
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  // Adds virtuals when converting to JSON
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for formatted price (e.g., $29.99)
ProductSchema.virtual('formattedPrice').get(function() {
  return `₹${this.price.toFixed(2)}`;
});

// Create text index for search functionality
ProductSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Product', ProductSchema);