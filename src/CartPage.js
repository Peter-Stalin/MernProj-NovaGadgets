



// 06/07/2025..............................................................

import React, { useState } from 'react';
import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom';
import './CartPage.css';
import axios from 'axios';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const navigate = useNavigate();
  const [checkoutStep, setCheckoutStep] = useState('cart');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    paymentMethod: 'credit',
    cardNumber: '',
    expiry: '',
    cvv: '',
    upiId: ''
  });
  // Store the final total before clearing cart
  const [finalTotal, setFinalTotal] = useState(0);
  const [confirmedCart, setConfirmedCart] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = () => setCheckoutStep('checkout');
  
  // const handlePaymentSubmit = (e) => {
  //   e.preventDefault();
  //   // Save the cart and total before clearing
  //   setFinalTotal(cartTotal);
  //   setConfirmedCart([...cart]);
  //   clearCart();
  //   setCheckoutStep('complete');
  // };

  const handlePaymentSubmit = async (e) => {
  e.preventDefault();

  try {
    // Generate order number
    const orderNumber = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');

    // Prepare order data
    const orderData = {
      orderNumber,
      customer: {
        name: formData.name,
        email: formData.email,
        mobile: formData.mobile,
        address: {
          street: formData.address,
          city: formData.city,
          state: formData.state,
          zip: formData.zip,
        },
      },
      payment: {
        method: formData.paymentMethod,
        cardLast4: formData.paymentMethod === 'credit' ? formData.cardNumber.slice(-4) : undefined,
        upiId: formData.paymentMethod === 'upi' ? formData.upiId : undefined,
      },
      items: cart.map(item => ({
        productId: item.id || item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image, // Optional
      })),
      total: cartTotal,
      status: 'completed',
      orderDate: new Date().toISOString()
    };

    // Simple POST request without auth headers
    const response = await axios.post('http://localhost:5000/api/orders', orderData, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Check if MongoDB created the document
    if (response.data && response.data._id) {
      setFinalTotal(cartTotal);
      setConfirmedCart([...cart]);
      clearCart();
      setCheckoutStep('complete');
    } else {
      throw new Error('Failed to get order ID from server');
    }

  } catch (error) {
    console.error('Order submission failed:', error);
    alert(
      error.response?.data?.message || 
      'Order failed. Please check your details and try again.'
    );
  }
};

//   const handlePaymentSubmit = async (e) => {
//   e.preventDefault();
  
//   try {
//     // Generate order number
//     const orderNumber = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    
//     // Create order data
//     const orderData = {
//       orderNumber,
//       items: cart.map(item => ({
//         productId: item.productId,
//         name: item.name,
//         price: item.price,
//         quantity: item.quantity,
//         image: item.image,
//         description: item.description
//       })),
//       customer: {
//         name: formData.name,
//         email: formData.email,
//         mobile: formData.mobile,
//         address: {
//           street: formData.address,
//           city: formData.city,
//           state: formData.state,
//           zip: formData.zip
//         }
//       },
//       payment: {
//         method: formData.paymentMethod,
//         details: formData.paymentMethod === 'credit' ? {
//           last4: formData.cardNumber.slice(-4)
//         } : formData.paymentMethod === 'upi' ? {
//           upiId: formData.upiId
//         } : {}
//       },
//       total: cartTotal
//     };

//     // Save order to database
//     const response = await axios.post('/api/orders', orderData);
    
//     // Save the cart and total before clearing
//     setFinalTotal(cartTotal);
//     setConfirmedCart([...cart]);
    
//     // Clear cart
//     await clearCart();
    
//     // Move to confirmation
//     setCheckoutStep('complete');
    
//   } catch (error) {
//     console.error('Order submission error:', error);
//     alert('Failed to place order. Please try again.');
//   }
// };

  const handleContinueShopping = () => navigate('/products');

  const renderCart = () => (
    <div className="cart-content">
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.productId} className="cart-item glow-on-hover">
            <div className="cart-item-image-container">
              <img src={item.image} alt={item.name} className="cart-item-image" />
            </div>
            <div className="cart-item-details">
              <h3 className="product-title">{item.name}</h3>
              <p className="product-description">{item.description}</p>
              <div className="price-tag">₹{item.price.toLocaleString()}</div>
              
              <div className="item-controls">
                <div className="quantity-selector">
                  <button 
                    className="quantity-btn minus"
                    onClick={() => updateQuantity(item.productId, -1)}
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button 
                    className="quantity-btn plus"
                    onClick={() => updateQuantity(item.productId, 1)}
                  >
                    +
                  </button>
                </div>
                <button 
                  className="remove-item-btn"
                  onClick={() => removeFromCart(item.productId)}
                >
                  <i className="fas fa-trash"></i> Remove
                </button>
              </div>
            </div>
            <div className="item-total">
              ₹{(item.price * item.quantity).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
      
      <div className="order-summary-card">
        <h3 className="summary-title">Order Summary</h3>
        <div className="summary-details">
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{cartTotal.toLocaleString()}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span className="free-shipping">FREE</span>
          </div>
          <div className="summary-row grand-total">
            <span>Total</span>
            <span>₹{cartTotal.toLocaleString()}</span>
          </div>
        </div>
        
        <div className="action-buttons">
          <button 
            className="checkout-btn pulse"
            onClick={handleCheckout}
          >
            Proceed to Checkout <i className="fas fa-arrow-right"></i>
          </button>
          <button 
            className="continue-shopping-btn"
            onClick={handleContinueShopping}
          >
            <i className="fas fa-shopping-bag"></i> Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );

  const renderCheckoutForm = () => (
    <div className="checkout-flow">
      <div className="checkout-progress">
        <div className={`progress-step ${checkoutStep === 'cart' ? 'active' : 'completed'}`}>
          <span>1</span>
          <p>Shopping Cart</p>
        </div>
        <div className={`progress-step ${checkoutStep === 'checkout' ? 'active' : ''}`}>
          <span>2</span>
          <p>Checkout</p>
        </div>
        <div className={`progress-step ${checkoutStep === 'complete' ? 'active' : ''}`}>
          <span>3</span>
          <p>Confirmation</p>
        </div>
      </div>

      <div className="checkout-container">
        <div className="checkout-form-container">
          <h2 className="checkout-title"><i className="fas fa-truck"></i> Shipping Details</h2>
          <form onSubmit={handlePaymentSubmit} className="checkout-form">
            <div className="form-grid">
              <div className="form-group floating">
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  required 
                />
                <label>Full Name</label>
              </div>
              <div className="form-group floating">
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleInputChange} 
                  required 
                />
                <label>Email Address</label>
              </div>
              <div className="form-group floating">
                <input 
                  type="tel" 
                  name="mobile" 
                  value={formData.mobile} 
                  onChange={handleInputChange} 
                  required 
                />
                <label>Mobile Number</label>
              </div>
              <div className="form-group floating full-width">
                <input 
                  type="text" 
                  name="address" 
                  value={formData.address} 
                  onChange={handleInputChange} 
                  required 
                />
                <label>Street Address</label>
              </div>
              <div className="form-group floating">
                <input 
                  type="text" 
                  name="city" 
                  value={formData.city} 
                  onChange={handleInputChange} 
                  required 
                />
                <label>City</label>
              </div>
              <div className="form-group floating">
                <input 
                  type="text" 
                  name="state" 
                  value={formData.state} 
                  onChange={handleInputChange} 
                  required 
                />
                <label>State</label>
              </div>
              <div className="form-group floating">
                <input 
                  type="text" 
                  name="zip" 
                  value={formData.zip} 
                  onChange={handleInputChange} 
                  required 
                />
                <label>ZIP Code</label>
              </div>
            </div>

            <h2 className="payment-title"><i className="fas fa-credit-card"></i> Payment Method</h2>
            <div className="payment-options">
              <label className={`payment-method ${formData.paymentMethod === 'credit' ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="credit" 
                  checked={formData.paymentMethod === 'credit'} 
                  onChange={handleInputChange} 
                />
                <div className="method-content">
                  <i className="far fa-credit-card"></i>
                  <span>Credit Card</span>
                </div>
              </label>
              
              <label className={`payment-method ${formData.paymentMethod === 'upi' ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="upi" 
                  checked={formData.paymentMethod === 'upi'} 
                  onChange={handleInputChange} 
                />
                <div className="method-content">
                  <i className="fas fa-mobile-alt"></i>
                  <span>UPI Payment</span>
                </div>
              </label>
              
              <label className={`payment-method ${formData.paymentMethod === 'paypal' ? 'selected' : ''}`}>
                <input 
                  type="radio" 
                  name="paymentMethod" 
                  value="paypal" 
                  checked={formData.paymentMethod === 'paypal'} 
                  onChange={handleInputChange} 
                />
                <div className="method-content">
                  <i className="fab fa-paypal"></i>
                  <span>PayPal</span>
                </div>
              </label>
            </div>

            {formData.paymentMethod === 'credit' && (
              <div className="credit-card-form">
                <div className="form-group floating">
                  <input 
                    type="text" 
                    name="cardNumber" 
                    value={formData.cardNumber} 
                    onChange={handleInputChange} 
                    placeholder=" " 
                    required 
                  />
                  <label>Card Number</label>
                  <i className="far fa-credit-card card-icon"></i>
                </div>
                <div className="form-row">
                  <div className="form-group floating">
                    <input 
                      type="text" 
                      name="expiry" 
                      value={formData.expiry} 
                      onChange={handleInputChange} 
                      placeholder=" " 
                      required 
                    />
                    <label>Expiry Date</label>
                  </div>
                  <div className="form-group floating">
                    <input 
                      type="text" 
                      name="cvv" 
                      value={formData.cvv} 
                      onChange={handleInputChange} 
                      placeholder=" " 
                      required 
                    />
                    <label>CVV</label>
                    <i className="fas fa-lock security-icon"></i>
                  </div>
                </div>
              </div>
            )}

            {formData.paymentMethod === 'upi' && (
              <div className="form-group floating">
                <input 
                  type="text" 
                  name="upiId" 
                  value={formData.upiId} 
                  onChange={handleInputChange} 
                  placeholder=" " 
                  required 
                />
                <label>UPI ID</label>
                <i className="fas fa-qrcode upi-icon"></i>
              </div>
            )}

            <div className="form-actions">
              <button 
                type="button" 
                className="back-btn"
                onClick={() => setCheckoutStep('cart')}
              >
                <i className="fas fa-arrow-left"></i> Back to Cart
              </button>
              <button type="submit" className="place-order-btn pulse">
                <i className="fas fa-lock"></i> Place Secure Order
              </button>
            </div>
          </form>
        </div>

        <div className="order-summary-sidebar">
          <h3 className="sidebar-title"><i className="fas fa-receipt"></i> Order Summary</h3>
          <div className="order-items">
            {cart.map(item => (
              <div key={item.productId} className="order-item">
                <div className="item-image-container">
                  <img src={item.image} alt={item.name} className="item-image" />
                  <span className="item-quantity">{item.quantity}</span>
                </div>
                <div className="item-info">
                  <h4 className="item-name">{item.name}</h4>
                  <p className="item-description">{item.description}</p>
                </div>
                <div className="item-price">₹{(item.price * item.quantity).toLocaleString()}</div>
              </div>
            ))}
          </div>
          <div className="order-totals">
            <div className="total-row">
              <span>Subtotal</span>
              <span>₹{cartTotal.toLocaleString()}</span>
            </div>
            <div className="total-row">
              <span>Shipping</span>
              <span className="free">FREE</span>
            </div>
            <div className="total-row grand-total">
              <span>Total</span>
              <span>₹{cartTotal.toLocaleString()}</span>
            </div>
          </div>
          <div className="secure-checkout-badge">
            <i className="fas fa-lock"></i>
            <span>Secure Checkout</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderConfirmation = () => (
    <div className="confirmation-screen">
      <div className="confirmation-card">
        <div className="confirmation-header">
          <div className="success-animation">
            <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
              <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
          </div>
          <h2 className="confirmation-title">Order Confirmed!</h2>
          <p className="confirmation-message">
            Thank you for your purchase! A confirmation has been sent to <strong>{formData.email}</strong>.
          </p>
          <div className="order-number">
            Order #: <span>{Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}</span>
          </div>
        </div>

        <div className="order-details">
          <h3 className="details-title"><i className="fas fa-box-open"></i> Your Order</h3>
          <div className="ordered-items">
            {confirmedCart.map(item => (
              <div key={item.productId} className="ordered-item">
                <div className="product-image-container">
                  <img src={item.image} alt={item.name} className="product-image" />
                </div>
                <div className="product-info">
                  <h4 className="product-name">{item.name}</h4>
                  <p className="product-description">{item.description}</p>
                  <div className="product-meta">
                    <span className="product-quantity">Qty: {item.quantity}</span>
                    <span className="product-price">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="shipping-details">
            <h4><i className="fas fa-truck"></i> Shipping to</h4>
            <p>
              {formData.name}<br />
              {formData.address}<br />
              {formData.city}, {formData.state} {formData.zip}<br />
              {formData.mobile}
            </p>
          </div>
          <div className="payment-details">
            <h4><i className="fas fa-credit-card"></i> Payment Method</h4>
            <p>
              {formData.paymentMethod === 'credit' && 'Credit Card ending in •••• ' + formData.cardNumber.slice(-4)}
              {formData.paymentMethod === 'upi' && 'UPI: ' + formData.upiId}
              {formData.paymentMethod === 'paypal' && 'PayPal'}
            </p>
          </div>
          <div className="order-total">
            <div className="total-row">
              <span>Total Paid:</span>
              <span className="amount">₹{finalTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="confirmation-actions">
          <button 
            className="track-order-btn"
            onClick={() => navigate('/orders')}
          >
            <i className="fas fa-map-marker-alt"></i> Track Your Order
          </button>
          <button 
            className="shop-again-btn"
            onClick={handleContinueShopping}
          >
            <i className="fas fa-shopping-bag"></i> Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="cart-page-container">
      <div className="cart-page">
        <h1 className="page-title">
          {checkoutStep === 'cart' && 'Your Shopping Cart'}
          {checkoutStep === 'checkout' && 'Secure Checkout'}
          {checkoutStep === 'complete' && 'Order Confirmation'}
        </h1>
        
        {cart.length === 0 && checkoutStep !== 'complete' ? (
          <div className="empty-cart-state">
            <div className="empty-cart-icon">
              <i className="fas fa-shopping-cart"></i>
            </div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything to your cart yet</p>
            <button 
              className="start-shopping-btn"
              onClick={handleContinueShopping}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            {checkoutStep === 'cart' && renderCart()}
            {checkoutStep === 'checkout' && renderCheckoutForm()}
            {checkoutStep === 'complete' && renderConfirmation()}
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;


