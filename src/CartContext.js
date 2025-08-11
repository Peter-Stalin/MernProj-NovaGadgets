

import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:5000/api';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });
  const [isLoading, setIsLoading] = useState(true);

  // Load initial cart
  const loadCart = async () => {
    try {
      const { data } = await axios.get('/cart');
      setCart(data);
    } catch (err) {
      console.error('Cart loading:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Initialize
  useEffect(() => {
    loadCart();
  }, []);

  // Add item to cart
  const addToCart = async (product) => {
    try {
      const existing = cart.items.find(i => i.productId === product.id);
      let newItems;
      
      if (existing) {
        newItems = cart.items.map(i => 
          i.productId === product.id 
            ? { ...i, quantity: i.quantity + 1 } 
            : i
        );
      } else {
        newItems = [
          ...cart.items,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            description: product.description,
            quantity: 1
          }
        ];
      }

      // Update local state immediately
      setCart(prev => ({ ...prev, items: newItems }));
      
      // Persist to backend
      await axios.post('/cart', { items: newItems });
      
      return true;
    } catch (err) {
      console.error('adding to cart:', err);
      return false;
    }
  };

  // Update item quantity
  const updateQuantity = async (productId, change) => {
    try {
      const newItems = cart.items
        .map(item => 
          item.productId === productId 
            ? { ...item, quantity: Math.max(1, item.quantity + change) } 
            : item
        )
        .filter(item => item.quantity > 0);

      setCart(prev => ({ ...prev, items: newItems }));
      await axios.post('/cart', { items: newItems });
    } catch (err) {
      console.error('updating quantity:', err);
    }
  };

  // Remove item from cart
  const removeFromCart = async (productId) => {
    try {
      const newItems = cart.items.filter(i => i.productId !== productId);
      setCart(prev => ({ ...prev, items: newItems }));
      await axios.post('/cart', { items: newItems });
    } catch (err) {
      console.error('removing from cart:', err);
    }
  };

  // Clear entire cart
  const clearCart = async () => {
    try {
      setCart({ items: [] });
      await axios.delete('/cart');
    } catch (err) {
      console.error('clearing cart:', err);
    }
  };

  // Calculate cart totals
  const cartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      cart: cart.items,
      cartCount,
      cartTotal,
      isLoading,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);