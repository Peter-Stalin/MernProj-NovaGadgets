import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import Navigation from './Nav';
import './Deals.css';

import { FiChevronLeft, FiChevronRight, FiShoppingCart , FiStar } from 'react-icons/fi';

// Import images
import Watch1 from './images/Watch/FastTrack-removebg-preview.png';
import Watch2 from './images/Watch/NoiseDiva2-Women-removebg-preview.png';
import samsungPro from './images/SamsungS252.jpeg';
import iphonepro from './images/iphone16.jpeg';
import CyberPowerPC from './images/PC/CyberPowerPC_-_Gamer_Master_Gaming_Desktop_-_AMD_Ryzen_7_5700X_-_16GB_Memory_-_AMD_Radeon_RX_6600_XT_-_1TB_HDD_+_500GB_SSD-removebg-preview.png';
import AcerLaptop from './images/PC/acer_Travel_Lite_Professional__AMD_Ryzen_7-7730U__32GB_RAM-removebg-preview.png';

// Import videos
import RedmiAd from './images/Deals/RedmiTVAd.mp4';
import RealmeAd from './images/Deals/Realme11ProVid.mp4';
import AppleVisionAd from './images/Deals/AppleVisionProVid.mp4';

const Deals = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [currentAd, setCurrentAd] = useState(0);
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60); // 24 hours in seconds
  const [currentTrendingIndex, setCurrentTrendingIndex] = useState(0);
  const [dealTimers, setDealTimers] = useState({
    1: 6 * 60 * 60 + 45 * 60, // 6h 45m in seconds
    2: 4 * 60 * 60 + 30 * 60, // 4h 30m in seconds
    3: 12 * 60 * 60 + 15 * 60, // 12h 15m in seconds
    4: 8 * 60 * 60 + 20 * 60, // 8h 20m in seconds
    5: 15 * 60 * 60 + 10 * 60, // 15h 10m in seconds
    6: 9 * 60 * 60 + 45 * 60, // 9h 45m in seconds
  });

  const ads = [
    { video: RedmiAd, title: "Redmi Note 12 Pro", discount: "30% OFF" },
    { video: RealmeAd, title: "Realme 11 Pro+", discount: "25% OFF" },
    { video: AppleVisionAd, title: "Apple Vision Pro", discount: "15% OFF" }
  ];

  const deals = [
    {
      id: 1,
      image: Watch1,
      name: "Fastrack Reflex",
      price: 2499,
      originalPrice: 3999,
      discount: "38% OFF",
      category: "watches",
      description: "Premium smartwatch with fitness tracking"
    },
    {
      id: 2,
      image: Watch2,
      name: "Noise Diva 2",
      price: 1999,
      originalPrice: 3499,
      discount: "43% OFF",
      category: "watches",
      description: "Elegant smartwatch for women"
    },
    {
      id: 3,
      image: samsungPro,
      name: "Samsung Galaxy S24",
      price: 79999,
      originalPrice: 89999,
      discount: "11% OFF",
      category: "phones",
      description: "Flagship smartphone with 200MP camera"
    },
    {
      id: 4,
      image: iphonepro,
      name: "iPhone 16 Pro",
      price: 129999,
      originalPrice: 139999,
      discount: "7% OFF",
      category: "phones",
      description: "A17 Pro chip with titanium design"
    },
    {
      id: 5,
      image: CyberPowerPC,
      name: "CyberPower Gaming PC",
      price: 89999,
      originalPrice: 109999,
      discount: "18% OFF",
      category: "computers",
      description: "AMD Ryzen 7 5700X with Radeon RX 6600 XT"
    },
    {
      id: 6,
      image: AcerLaptop,
      name: "Acer Travel Lite Pro",
      price: 74999,
      originalPrice: 84999,
      discount: "12% OFF",
      category: "computers",
      description: "AMD Ryzen 7-7730U with 32GB RAM"
    }
  ];

  const trendingItems = deals.slice(0, 6); // Use first 6 deals as trending items
  const itemsPerPage = 4; // Number of items to show at once

  useEffect(() => {
    // Rotate ads every 10 seconds
    const adInterval = setInterval(() => {
      setCurrentAd((prev) => (prev + 1) % ads.length);
    }, 10000);

    // Countdown timers
    const timerInterval = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
      
      setDealTimers(prevTimers => {
        const newTimers = {...prevTimers};
        for (const id in newTimers) {
          if (newTimers[id] > 0) {
            newTimers[id] -= 1;
          }
        }
        return newTimers;
      });
    }, 1000);

    return () => {
      clearInterval(adInterval);
      clearInterval(timerInterval);
    };
  }, []);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}h ${minutes}m ${secs}s`;
  };

  const getTimeLeftForDeal = (id) => {
    return formatTime(dealTimers[id] || 0);
  };

  const handleCarouselNav = (direction) => {
    if (direction === 'prev') {
      setCurrentTrendingIndex(prev => 
        prev === 0 ? trendingItems.length - itemsPerPage : prev - 1
      );
    } else {
      setCurrentTrendingIndex(prev => 
        prev >= trendingItems.length - itemsPerPage ? 0 : prev + 1
      );
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart`);
  };

  const handleBuyNow = (product) => {
    addToCart(product);
    navigate('/cart');
  };

  return (
    <div className="deals-page">
      {/* <Navigation /> */}
      
      {/* Hero Section with Video Ad */}
      <div className="ad-hero">
        <div className="ad-container">
          <video 
            src={ads[currentAd].video} 
            autoPlay 
            muted 
            loop 
            playsInline
            className="ad-video"
          />
          <div className="ad-overlay">
            <h2>{ads[currentAd].title}</h2>
            <div className="discount-badge">{ads[currentAd].discount}</div>
            <button className="shop-now-btn">Shop Now</button>
          </div>
        </div>
      </div>

      {/* Flash Sale Countdown */}
      <div className="flash-sale-header">
        <h2>FLASH SALE</h2>
        <div className="countdown-timer">
          <span>Ends in: {formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Deals Grid */}
      <div className="deals-container">
        {deals.map((deal) => (
          <div key={deal.id} className="deal-card">
            <div className="deal-badge">{deal.discount}</div>
            <div className="time-left">Ends in: {getTimeLeftForDeal(deal.id)}</div>
            <img src={deal.image} alt={deal.name} className="deal-image" />
            <div className="deal-info">
              <h3>{deal.name}</h3>
              <div className="price-container">
                <span className="current-price">₹{deal.price.toLocaleString()}</span>
                <span className="original-price">₹{deal.originalPrice.toLocaleString()}</span>
              </div>
              <p className="deal-description">{deal.description}</p>
            </div>
            <div className="deal-actions">
              <button 
                className="add-to-cart" 
                onClick={() => handleAddToCart(deal)}
              >
                Add to Cart
              </button>
              <button 
                className="buy-now" 
                onClick={() => handleBuyNow(deal)}
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Trending Now Carousel 
      <div className="trending-now-section">
        <h2>Trending Now</h2>
        <div className="trending-carousel">
          <button className="carousel-nav prev" onClick={() => handleCarouselNav('prev')}>
            <FiChevronLeft />
          </button>
          
          <div className="trending-items">
            {trendingItems
              .slice(currentTrendingIndex, currentTrendingIndex + itemsPerPage)
              .map((item, index) => (
                <div key={index} className="trending-item">
                  <img src={item.image} alt={item.name} />
                  <div className="trending-overlay">
                    <h3>{item.name}</h3>
                    <div className="trending-price">₹{item.price.toLocaleString()}</div>
                    <button 
                      className="quick-view-btn"
                      onClick={() => handleAddToCart(item)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
          </div>
          
          <button className="carousel-nav next" onClick={() => handleCarouselNav('next')}>
            <FiChevronRight />
          </button>
        </div>
      */}
     <div className="trending-section">
  <div className="trending-header">
    <h2 className="trending-title">
      <span className="title-text">Trending Now</span>
      <span className="title-highlight"></span>
    </h2>
    <div className="trending-nav">
      <button className="nav-button prev" onClick={() => handleCarouselNav('prev')}>
        <FiChevronLeft className="nav-icon" />
      </button>
      <button className="nav-button next" onClick={() => handleCarouselNav('next')}>
        <FiChevronRight className="nav-icon" />
      </button>
    </div>
  </div>

  <div className="trending-container">
    <div className="trending-grid">
      {trendingItems.slice(currentTrendingIndex, currentTrendingIndex + itemsPerPage).map((item, index) => (
        <div key={index} className="trending-card">
          <div className="card-badge">Popular</div>
          <div className="card-image-container">
            <img src={item.image} alt={item.name} className="card-image" loading="lazy" />
            <button className="add-to-cart-button" onClick={() => handleAddToCart(item)}>
              <FiShoppingCart className="cart-icon" />
              <span>Add to Cart</span>
            </button>
          </div>
          <div className="card-details">
            <h3 className="card-title">{item.name}</h3>
            <div className="card-price-container">
              <span className="card-price">₹{item.price.toLocaleString()}</span>
              {item.originalPrice && (
                <span className="card-original-price">₹{item.originalPrice.toLocaleString()}</span>
              )}
            </div>
            <div className="card-rating">
              <FiStar className="star-icon" />
              <span>{item.rating || '4.5'}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

      {/* Best Deals Under ₹10,000 */}
      <div className="budget-deals-section">
        <h2>Best Deals Under ₹10,000</h2>
        <div className="budget-deals-grid">
          {deals
            .filter(deal => deal.price < 10000)
            .map(deal => (
              <div key={deal.id} className="budget-deal-card">
                <img src={deal.image} alt={deal.name} />
                <div className="budget-deal-info">
                  <h3>{deal.name}</h3>
                  <div className="price-container">
                    <span className="current-price">₹{deal.price.toLocaleString()}</span>
                    <span className="original-price">₹{deal.originalPrice.toLocaleString()}</span>
                  </div>
                  <button 
                    className="budget-deal-btn"
                    onClick={() => handleAddToCart(deal)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))
          }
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
    </div>
  );
};

export default Deals;