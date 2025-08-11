

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import Navigation from './Nav';
import './Product.css';

// Image imports
import Watch1 from './images/Watch/FastTrack-removebg-preview.png';
import Watch2 from './images/Watch/NoiseDiva2-Women-removebg-preview.png';
import Watch3 from './images/Watch/Fire-BolttPhoenixPro-removebg-preview.png';
import Watch4 from './images/Watch/AGEasyBoatProtecNeo-removebg-preview.png';
import SoundBar1 from './images/TV/soundBar-removebg-preview.png';
import SoundBar2 from './images/TV/Bar-removebg-preview.png';
import SamsungTV1 from './images/TV/samsung60-removebg-preview.png';
import SamsungTV2 from './images/TV/SamsungTV-removebg-preview.png';
import SonyTV1 from './images/TV/Sony-removebg-preview.png';
import samsungPro from './images/SamsungS252.jpeg';
import iphonepro from './images/iphone16.jpeg';
import vivopro from './images/VivoY39.png';
import redmipro from './images/VivoY39.png';
import CyberPowerPC from './images/PC/CyberPowerPC_-_Gamer_Master_Gaming_Desktop_-_AMD_Ryzen_7_5700X_-_16GB_Memory_-_AMD_Radeon_RX_6600_XT_-_1TB_HDD_+_500GB_SSD-removebg-preview.png';
import AMDProcessor from './images/PC/AMD-Ryzen5-3600DesktopProcessor6Cores-removebg-preview.png';
import LexonKeyboard from './images/PC/LexonElec-K670-Wireless-Gaming-Keyboard-and-Mouse-PRODUCT-removebg-preview.png';
import AcerLaptop from './images/PC/acer_Travel_Lite_Professional__AMD_Ryzen_7-7730U__32GB_RAM-removebg-preview.png';
import CimetechMouse from './images/PC/cimetech_Dual_Mode__BT_5.1+2.4G__Wireless_Mouse2-removebg-preview.png';
import canon from './images/Camera/Canon EOS 4000D DSLR Camera EF-S 18.webp';
import kodak from './images/Camera/Kodak PIXPRO AZ425 20.7 Megapixel Bridge Camera, Black.webp';
import SonyCam from './images/Camera/Sony Alpha a7 III Mirrorless Digital Camera with 28-70mm Lens.webp';
import Rebel from './images/Camera/eos-rebel-t7-double-zoom-lens-kit_3.webp';

const Products = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { addToCart } = useCart();
  const [addingItem, setAddingItem] = useState(null);

  // Complete product data
  const productsData = [
    // Watches
    {
      id: 1,
      name: "FastTrack Watch",
      price: 1999,
      category: "watch",
      image: Watch1,
      description: "Premium smartwatch with fitness tracking"
    },
    {
      id: 2,
      name: "Noise Diva2 Women's Watch",
      price: 2499,
      category: "watch",
      image: Watch2,
      description: "Elegant smartwatch for women"
    },
    {
      id: 3,
      name: "Fire-Boltt Phoenix Pro",
      price: 1799,
      category: "watch",
      image: Watch3,
      description: "Sports smartwatch with heart rate monitoring"
    },
    {
      id: 4,
      name: "AGEasy Boat Protec Neo",
      price: 1599,
      category: "watch",
      image: Watch4,
      description: "Budget smartwatch with Bluetooth calling"
    },
    
    // TVs
    {
      id: 5,
      name: "Sony Bravia 55\" 4K TV",
      price: 54999,
      category: "tv",
      image: SonyTV1,
      description: "4K HDR Android TV with Dolby Vision"
    },
    {
      id: 6,
      name: "Samsung 60\" QLED TV",
      price: 74999,
      category: "tv",
      image: SamsungTV1,
      description: "Quantum Dot technology with 120Hz refresh rate"
    },
    {
      id: 7,
      name: "Samsung Crystal UHD 43\"",
      price: 32999,
      category: "tv",
      image: SamsungTV2,
      description: "Crystal clear 4K UHD resolution"
    },
    {
      id: 8,
      name: "SoundBar Pro",
      price: 8999,
      category: "tv",
      image: SoundBar1,
      description: "Immersive 5.1 surround sound experience"
    },
    {
      id: 9,
      name: "Bass Boost SoundBar",
      price: 5999,
      category: "tv",
      image: SoundBar2,
      description: "Powerful bass with wireless subwoofer"
    },
    
    // Mobiles
    {
      id: 10,
      name: "Samsung Galaxy S25 Pro",
      price: 89999,
      category: "mobile",
      image: samsungPro,
      description: "Flagship smartphone with 200MP camera"
    },
    {
      id: 11,
      name: "iPhone 16 Pro",
      price: 109999,
      category: "mobile",
      image: iphonepro,
      description: "A17 Pro chip with titanium design"
    },
    {
      id: 12,
      name: "Vivo Y39 Pro",
      price: 24999,
      category: "mobile",
      image: vivopro,
      description: "50MP camera with AMOLED display"
    },
    {
      id: 13,
      name: "Redmi Note 13 Pro",
      price: 21999,
      category: "mobile",
      image: redmipro,
      description: "120Hz display with 108MP camera"
    },
    
    // Computers
    {
      id: 14,
      name: "CyberPowerPC Gamer Master",
      price: 89999,
      category: "computer",
      image: CyberPowerPC,
      description: "AMD Ryzen 7 5700X with Radeon RX 6600 XT"
    },
    {
      id: 15,
      name: "AMD Ryzen 5 3600",
      price: 14999,
      category: "computer",
      image: AMDProcessor,
      description: "6-core 12-thread desktop processor"
    },
    {
      id: 16,
      name: "Lexon Wireless Gaming Keyboard",
      price: 3499,
      category: "computer",
      image: LexonKeyboard,
      description: "Mechanical feel with RGB lighting"
    },
    {
      id: 17,
      name: "Acer Travel Lite Professional",
      price: 65999,
      category: "computer",
      image: AcerLaptop,
      description: "AMD Ryzen 7-7730U with 32GB RAM"
    },
    {
      id: 18,
      name: "Cimetech Wireless Mouse",
      price: 1299,
      category: "computer",
      image: CimetechMouse,
      description: "Dual mode Bluetooth 5.1 + 2.4G wireless"
    },
    
    // Cameras
    {
      id: 19,
      name: "Canon EOS 4000D DSLR Camera",
      price: 32999,
      category: "camera",
      image: canon,
      description: "18-55mm lens, 24.1MP APS-C CMOS sensor"
    },
    {
      id: 20,
      name: "Kodak PIXPRO AZ425",
      price: 18999,
      category: "camera",
      image: kodak,
      description: "20.7MP bridge camera with 42x optical zoom"
    },
    {
      id: 21,
      name: "Sony Alpha a7 III",
      price: 149999,
      category: "camera",
      image: SonyCam,
      description: "Mirrorless camera with 28-70mm lens"
    },
    {
      id: 22,
      name: "Canon EOS Rebel T7",
      price: 35999,
      category: "camera",
      image: Rebel,
      description: "Double zoom lens kit, 24.1MP sensor"
    }
  ];

  // Filter products by category
  const filteredProducts = selectedCategory === 'all' 
    ? productsData 
    : productsData.filter(product => product.category === selectedCategory);

  // Add to cart function
  const handleAddToCart = async (productId) => {
    setAddingItem(productId);
    try {
      const product = productsData.find(p => p.id === productId);
      if (!product) throw new Error('Product not found');
      
      const success = await addToCart(product);
      if (!success) throw new Error('Failed to add to cart');
      
      alert(`${product.name} added to cart successfully!`);
    } catch (error) {
      alert(error.message || 'Failed to add item to cart');
      console.error('Cart error:', error);
    } finally {
      setAddingItem(null);
    }
  };

  // Buy now function
  const handleBuyNow = async (productId) => {
    setAddingItem(productId);
    try {
      const product = productsData.find(p => p.id === productId);
      if (!product) throw new Error('Product not found');
      
      const success = await addToCart(product);
      if (!success) throw new Error('Failed to add to cart');
      
      navigate('/cart'); // Only navigate if successful
    } catch (error) {
      alert(error.message || 'Failed to proceed to checkout');
      console.error('Buy now error:', error);
    } finally {
      setAddingItem(null);
    }
  };

  // Category names for display
  const categoryNames = {
    'all': 'All Products',
    'watch': 'Watches',
    'mobile': 'Mobiles',
    'computer': 'Computers',
    'tv': 'TV & Sound',
    'camera': 'Cameras'
  };

  return (
    <>
      {/* <Navigation /> */}
    <div className="container">
      <div className="products-page">
        {/* Category Filters */}
        <div className="category-filters">
          {Object.keys(categoryNames).map(category => (
            <button
              key={category}
              className={`category-filter ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              <i className={`icon-${category}`}></i>
              <span>{categoryNames[category]}</span>
            </button>
          ))}
        </div>

        {/* Product Cards */}
        <div className="products-container">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <img 
                src={product.image} 
                alt={product.name} 
                className="product-image"
                onClick={() => navigate(`/product/${product.id}`)} // Optional: Add click to view details
              />
              <h3>{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <div className="price">₹{product.price.toLocaleString()}</div>
              <div className="product-actions">
                <button 
                  className="add-to-cart"
                  onClick={() => handleAddToCart(product.id)}
                  disabled={addingItem === product.id}
                >
                  {addingItem === product.id ? (
                    <>
                      <span className="spinner"></span> Adding...
                    </>
                  ) : 'Add to Cart'}
                </button>
                <button 
                  className="buy-now"
                  onClick={() => handleBuyNow(product.id)}
                  disabled={addingItem === product.id}
                >
                  {addingItem === product.id ? (
                    <>
                      <span className="spinner"></span> Processing...
                    </>
                  ) : 'Buy Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
          </div>
      {/* Footer */}
      <div className="container-fluid bg-dark text-light pt-5 pb-3 mt-5">
        <div className="container">
          <div className="row">
            <div className="col-md-3 mb-4">
              <h4 className="text-uppercase">NovaGadget</h4>
              <p>Your one-stop shop for smart gadgets, tech accessories, and futuristic devices.</p>
            </div>
            <div className="col-md-3 mb-4">
              <h5>Quick Links</h5>
              <ul className="list-unstyled">
                <li><a href="/" className="text-decoration-none text-light">Home</a></li>
                <li><a href="/products" className="text-decoration-none text-light">Products</a></li>
                <li><a href="/categories" className="text-decoration-none text-light">Categories</a></li>
                <li><a href="/contact" className="text-decoration-none text-light">Contact</a></li>
              </ul>
            </div>
            <div className="col-md-3 mb-4">
              <h5>Contact</h5>
              <p><i className="fas fa-envelope me-2"></i>support@novagadget.com</p>
              <p><i className="fas fa-phone me-2"></i>+91 98765 43210</p>
            </div>
            <div className="col-md-3 mb-4">
              <h5>Follow Us</h5>
              <div className="d-flex gap-3">
                <a href="#"><i className="fab fa-facebook-f text-light fs-5"></i></a>
                <a href="#"><i className="fab fa-instagram text-light fs-5"></i></a>
                <a href="#"><i className="fab fa-twitter text-light fs-5"></i></a>
                <a href="#"><i className="fab fa-youtube text-light fs-5"></i></a>
              </div>
            </div>
          </div>
          <hr className="bg-light" />
          <div className="text-center mt-3">
            <small>&copy; {new Date().getFullYear()} NovaGadget. All rights reserved.</small>
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;