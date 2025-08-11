

// new 776

import React, { useState, useEffect } from 'react'; // Add useEffect here
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import Navigation from './Nav';
import './App.css';

import { FiChevronLeft, FiChevronRight, FiShoppingCart , FiStar ,FiClock} from 'react-icons/fi';


// Image imports
import Carousel1 from './images/Posters/image.png';
import Clr1 from './images/vivo2.png';
import Cat1 from './images/lap.png';
import Cat2 from './images/Playstation.png';
import Cat3 from './images/Camera.png';
import Cat4 from './images/Watch.png';
import Cat5 from './images/Headphone.png';
import Cat6 from './images/Phones.jpg';
import TV from './images/Posters/MiTv.png';
import WatchPic from './images/Posters/watches.png';
import PC from './images/Posters/PC.png';
import Vr from './images/Posters/VR.png';

import samsungPro from './images/SamsungS252.jpeg';
import iphonepro from './images/iphone16.jpeg';
import vivopro from './images/VivoY39.png';
import redmipro from './images/VivoY39.png';

import SoundBar1 from './images/TV/soundBar-removebg-preview.png';
import SoundBar2 from './images/TV/Bar-removebg-preview.png';
import SamsungTV1 from './images/TV/samsung60-removebg-preview.png';
import SamsungTV2 from './images/TV/SamsungTV-removebg-preview.png';
import SonyTV1 from './images/TV/Sony-removebg-preview.png';

import Watch1 from './images/Watch/FastTrack-removebg-preview.png';
import Watch2 from './images/Watch/NoiseDiva2-Women-removebg-preview.png';
import Watch3 from './images/Watch/Fire-BolttPhoenixPro-removebg-preview.png';
import Watch4 from './images/Watch/AGEasyBoatProtecNeo-removebg-preview.png';

import CyberPowerPC from './images/PC/CyberPowerPC_-_Gamer_Master_Gaming_Desktop_-_AMD_Ryzen_7_5700X_-_16GB_Memory_-_AMD_Radeon_RX_6600_XT_-_1TB_HDD_+_500GB_SSD-removebg-preview.png';
import AMDProcessor from './images/PC/AMD-Ryzen5-3600DesktopProcessor6Cores-removebg-preview.png';
import LexonKeyboard from './images/PC/LexonElec-K670-Wireless-Gaming-Keyboard-and-Mouse-PRODUCT-removebg-preview.png';
import AcerLaptop from './images/PC/acer_Travel_Lite_Professional__AMD_Ryzen_7-7730U__32GB_RAM-removebg-preview.png';
import CimetechMouse from './images/PC/cimetech_Dual_Mode__BT_5.1+2.4G__Wireless_Mouse2-removebg-preview.png';

import singapore from './images/countries/singapore.jpg';
import usa from './images/countries/usa.jpg';
import germany from './images/countries/germany.jpg';
import india from './images/countries/india.jpg';
import nepal from './images/countries/nepal.jpg';
import malaysia from './images/countries/malaysia.jpg';

import tvImage from './images/CAT/TV-cat.jpg';
import headphoneImage from './images/CAT/HEADSET-cat.jpg';
import vrImage from './images/CAT/VR-cat.jpg';
import pcImage from './images/CAT/PC-cat.jpg';
import watchImage from './images/CAT/WATCH-cat.jpg';
import cameraImage from './images/CAT/CAMERA-cat.jpg';



const NovaGadget = () => {

  const navigate = useNavigate();
  const { addToCart } = useCart();


  // Mobile products data
  const [showVivoAlert, setShowVivoAlert] = useState(false);
  const mobileProducts = [
    {
      id: 10,
      name: "Samsung Galaxy S25 Pro",
      price: 89999,
      image: samsungPro,
      description: "Flagship smartphone with 200MP camera"
    },
    {
      id: 11,
      name: "iPhone 16 Pro",
      price: 109999,
      image: iphonepro,
      description: "A17 Pro chip with titanium design"
    },
    {
      id: 12,
      name: "Vivo Y39 Pro",
      price: 24999,
      image: vivopro,
      description: "50MP camera with AMOLED display"
    },
    {
      id: 13,
      name: "Redmi Note 13 Pro",
      price: 21999,
      image: redmipro,
      description: "120Hz display with 108MP camera"
    }
  ];

  // TV products data
  const [showTvAlert, setShowTvAlert] = useState(false);
  const tvProducts = [
    {
      id: 5,
      name: "Sony Bravia 55\" 4K TV",
      price: 54999,
      image: SonyTV1
    },
    {
      id: 6,
      name: "Samsung 60\" QLED TV",
      price: 74999,
      image: SamsungTV1
    },
    {
      id: 7,
      name: "Samsung Crystal UHD 43\"",
      price: 32999,
      image: SamsungTV2
    },
    {
      id: 8,
      name: "SoundBar Pro",
      price: 8999,
      image: SoundBar1
    },
    {
      id: 9,
      name: "Bass Boost SoundBar",
      price: 5999,
      image: SoundBar2
    }
  ];

  // Watch products data
  const [showWatchAlert, setShowWatchAlert] = useState(false);
  const watchProducts = [
    {
      id: 1,
      name: "FastTrack Watch",
      price: 1999,
      image: Watch1,
      originalPrice: 3499,
      description: "Premium smartwatch with fitness tracking"
    },
    {
      id: 2,
      name: "Noise Diva2 Women's Watch",
      price: 2499,
      image: Watch2,
      originalPrice: 2999,
      description: "Elegant smartwatch for women"
    },
    {
      id: 3,
      name: "Fire-Boltt Phoenix Pro",
      price: 1799,
      image: Watch3,
      originalPrice: 3999,
      description: "Sports smartwatch with heart rate monitoring"
    },
    {
      id: 4,
      name: "AGEasy Boat Protec Neo",
      price: 1599,
      image: Watch4,
      originalPrice: 3299,
      description: "Budget smartwatch with Bluetooth calling"
    }
  ];

  // PC products data
  const [showPcAlert, setShowPcAlert] = useState(false);
  const pcProducts = [
    {
      id: 14,
      name: "CyberPowerPC Gamer Master",
      price: 89999,
      image: CyberPowerPC,
      description: "AMD Ryzen 7 5700X with Radeon RX 6600 XT"
    },
    {
      id: 15,
      name: "AMD Ryzen 5 3600",
      price: 14999,
      image: AMDProcessor,
      description: "6-core 12-thread desktop processor"
    },
    {
      id: 16,
      name: "Lexon Wireless Gaming Keyboard",
      price: 3499,
      image: LexonKeyboard,
      description: "Mechanical feel with RGB lighting"
    },
    {
      id: 17,
      name: "Acer Travel Lite Professional",
      price: 65999,
      image: AcerLaptop,
      description: "AMD Ryzen 7-7730U with 32GB RAM"
    },
    {
      id: 18,
      name: "Cimetech Wireless Mouse",
      price: 1299,
      image: CimetechMouse,
      description: "Dual mode Bluetooth 5.1 + 2.4G wireless"
    }
  ];

  // Category data
  const categories = [
    { image: Cat1, name: "Laptops" },
    { image: Cat2, name: "Headphones" },
    { image: Cat3, name: "Smartphones" },
    { image: Cat4, name: "Drones" },
    { image: Cat5, name: "Watches" },
    { image: Cat6, name: "Cameras" }
  ];


  

  // Countries data
  const countries = [
    { name: 'Singapore', image: singapore },
    { name: 'USA', image: usa },
    { name: 'Germany', image: germany },
    { name: 'India', image: india },
    { name: 'Nepal', image: nepal },
    { name: 'Malaysia', image: malaysia }
  ];

  // State for PC showcase
  const [selectedPC, setSelectedPC] = useState(pcProducts[0]);

  // Handlers
  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart`);
  };

  const handleBuyNow = (product) => {
    addToCart(product);
    navigate('/cart');
  };


  // VR Headset...................
  // Add with your other product data
    const [showVrAlert, setShowVrAlert] = useState(false);
const vrProduct = {
  id: 19, // Make sure this ID is unique
  name: "Nova VR Box",
  price: 14999, // Example price
  image: Vr, // Using your imported image
  description: "Premium VR headset with 120° FOV and gamepad support"
};
const handleVrExperience = () => {
  // Option 1: Just add to cart
  addToCart(vrProduct);
  alert(`${vrProduct.name} added to cart!`);

  // Option 2: Add to cart AND navigate to checkout
  // addToCart(vrProduct);
  // navigate('/checkout'); 

  // Option 3: Open a modal confirmation
  // setShowVrModal(true);
};

// Cookies
// Add with your other state declarations

const [viewCount, setViewCount] = useState(0);
const [showNewProduct, setShowNewProduct] = useState(true);

// Define the iPhone product object (add with your other product data)
const iphoneProduct = {
  id: 11,
  name: "iPhone 16 Pro",
  price: 109999,
  image: iphonepro,
  description: "A17 Pro chip with titanium design"
};

// Handle the "View Now" click
const handleViewNow = () => {
  addToCart(iphoneProduct); // Add iPhone to cart
  navigate('/cart'); // Navigate to cart page
};

  


  return (
    <>
      {/* <Navigation /> */}
      
      {/* Hero Carousel */}
      <div className="container-fluid carousel py-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <img src={Carousel1} alt="" className="img-fluid car1" />
          </div>
          <div className="col-md-6">
            <div className="CarCent text-center px-3">
              <h1 className="mb-3">Smart Gadgets for your Comfort and Convenience</h1>
              <p className="mb-4">
                Smartphones, Smartwatches, Laptops, Cameras – All with cutting-edge tech and sleek design.
              </p>
              <div className="custom-search">
                <input type="text" placeholder="Search your favorite gadget..." />
                <button>
                  <i className="fas fa-search"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    {/* Categories Section ......................*/}
{/* Categories Section */}
<div className="categories-showcase py-5">
  <div className="container">
    <h2 className="categories-title mb-5">Shop by Category</h2>
    <div className="categories-grid">
      {categories.map((cat) => (
        <div key={cat.name} className="category-item">
          <div className="category-circle">
            <img 
              src={cat.image} 
              alt={cat.name} 
              className="category-image"
              loading="lazy"
            />
            <div className="category-overlay">
              <span className="category-label">{cat.name}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

      



      {/* Vivo CLR Section */}
     {/* Vivo V50 Section */}
<div className="clr-section">
  <div className="container-fluid py-5">
    <div className="row align-items-center">
      <div className="col-md-6 text-section">
        <h2 className="clr-brand">vivo</h2>
        <h2 className="clr-model">V50</h2>
        <h6 className="clr-tagline">Co-Engineered with</h6>
        <h4 className="clr-feature">ZEISS Portrait So Pro</h4>
        <button 
          className="clr-button"
          onClick={() => {
            addToCart({
              id: 21, // Unique ID
              name: "vivo V50 (ZEISS Edition)",
              price: 42999, // Example price
              image: Clr1,
              description: "Co-engineered with ZEISS Portrait So Pro camera system"
            });
            setShowVivoAlert(true);
            setTimeout(() => setShowVivoAlert(false), 3000);
          }}
        >
          <i className="fas fa-mobile-alt me-2"></i> Get Yours Now
        </button>
      </div>
      <div className="col-md-6">
        <img src={Clr1} alt="Vivo V50 Banner" className="img-fluid clr-image" />
      </div>
    </div>
  </div>

  {/* Vivo Notification */}
  {showVivoAlert && (
    <div className="vivo-notification">
      <div className="vivo-notification-content">
        <i className="fas fa-check-circle me-2"></i>
        vivo V50 added to your devices!
        <button 
          onClick={() => navigate('/cart')} 
          className="vivo-notification-btn"
        >
          <i className="fas fa-shopping-bag me-1"></i> View Cart
        </button>
      </div>
    </div>
  )}
</div>

      {/* Mobile Products */}
      <div className="container my-5">
        <h2 className="text-center mb-4 trending-title">Trending Mobiles on Sale</h2>
        <div className="row gy-4">
          {mobileProducts.map((product) => (
            <div className="col-md-3" key={product.id}>
              <div className="card cardStyle">
                <img src={product.image} className="card-img-top" alt={product.name} />
                <div className="card-body">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text">{product.description}</p>
                  <div className="d-flex justify-content-between gap-2">
                    <button 
                      className="btn btn-dark" 
                      onClick={() => handleBuyNow(product)}
                    >
                      Buy Now
                    </button>
                    <button 
                      className="btn btn-outline-dark"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TV Section */}
 
<div className="container-fluid redmi-tv-section my-5">
  <div className="row align-items-center">
    <div className="col-md-6 text-center fade-in-left">
      <img src={TV} alt="Redmi Smart TV" className="img-fluid redmi-tv-image" />
    </div>
    <div className="col-md-6 text-section fade-in-right">
      <h1 className="tv-brand">Redmi Smart TV</h1>
      <h3 className="tv-model">4K Ultra HD Android TV</h3>
      <p>Immerse yourself in breathtaking visuals and seamless streaming with Redmi's advanced display technology and smart features.</p>
      <ul className="tv-features">
        <li><i className="fas fa-tv"></i> 4K Ultra HD Display</li>
        <li><i className="fas fa-wifi"></i> Built-in Wi-Fi & Chromecast</li>
        <li><i className="fas fa-magic"></i> PatchWall with Android TV</li>
        <li><i className="fas fa-volume-up"></i> Dolby Vision & DTS-HD Audio</li>
      </ul>
      <button 
        className="view-product-btn"
        onClick={() => {
          addToCart({
            id: 20, // Unique ID
            name: "Redmi Smart TV 4K Ultra HD",
            price: 34999, // Example price
            image: TV,
            description: "55\" 4K Android TV with Dolby Vision"
          });
          setShowTvAlert(true);
          setTimeout(() => setShowTvAlert(false), 3000);
        }}
      >
        <i className="fas fa-tv me-2"></i> Add to Entertainment Setup
      </button>
    </div>
  </div>

  {/* TV Notification */}
  {showTvAlert && (
    <div className="tv-notification">
      <div className="tv-notification-content">
        <i className="fas fa-check-circle me-2"></i>
        Redmi Smart TV added to your setup!
        <button 
          onClick={() => navigate('/cart')} 
          className="tv-notification-btn"
        >
          <i className="fas fa-shopping-cart me-1"></i> View Cart
        </button>
      </div>
    </div>
  )}
</div>

      {/* TV Collection */}
      <div className="container my-5 tv-collection-section">
        <h2 className="text-center mb-5 fw-bold tv-collection-title">Experience The TV Collection</h2>
        <div className="tv-collection-grid d-flex flex-wrap justify-content-between">
          <div className="tv-collection-side-column d-flex flex-column justify-content-between gap-4">
            {tvProducts.slice(0, 2).map((product) => (
              <div key={product.id} className="tv-collection-card">
                <img src={product.image} alt={product.name} className="tv-collection-image" />
                <div className="tv-collection-overlay">
                  <button 
                    className="tv-collection-btn"
                    onClick={() => handleBuyNow(product)}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="tv-collection-center-wrapper d-flex justify-content-center align-items-center">
            <div className="tv-collection-card tv-collection-featured">
              <img src={tvProducts[3].image} alt={tvProducts[3].name} className="tv-collection-image" />
              <div className="tv-collection-overlay">
                <button 
                  className="tv-collection-btn"
                  onClick={() => handleBuyNow(tvProducts[3])}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
          <div className="tv-collection-side-column d-flex flex-column justify-content-between gap-4">
            {tvProducts.slice(3, 5).map((product) => (
              <div key={product.id} className="tv-collection-card">
                <img src={product.image} alt={product.name} className="tv-collection-image" />
                <div className="tv-collection-overlay">
                  <button 
                    className="tv-collection-btn"
                    onClick={() => handleBuyNow(product)}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Watch Section */}
<div className="container-fluid watch-section py-5">
  <div className="row align-items-center">
    <div className="col-md-6 text-center text-md-start watch-text">
      <h1 className="watch-title">Time Reimagined</h1>
      <h3 className="watch-subtitle">Smart Pulse Watch</h3>
      <p className="watch-description">
        Stay ahead of time with Smart Pulse Watch – a perfect blend of fashion and technology.
        Monitor your health, receive notifications, and track your fitness — all from your wrist.
      </p>
      <ul className="watch-features">
        <li><i className="fas fa-heartbeat"></i> Heart Rate & Sleep Monitoring</li>
        <li><i className="fas fa-walking"></i> Step Counter & GPS Tracking</li>
        <li><i className="fas fa-bell"></i> Smart Notifications</li>
        <li><i className="fas fa-tint"></i> Water Resistant Design</li>
      </ul>
      <button 
        className="watch-button"
        onClick={() => {
          addToCart(watchProducts[0]); // Adds first watch by default
          setShowWatchAlert(true);
          setTimeout(() => setShowWatchAlert(false), 3000);
        }}
      >
        <i className="fas fa-shopping-cart me-2"></i> Add to Collection
      </button>
    </div>
    <div className="col-md-6 text-center">
      <img src={WatchPic} alt="Smart Watch" className="img-fluid watch-image" />
    </div>
  </div>

  {/* Floating Notification */}
  {showWatchAlert && (
    <div className="watch-notification">
      <div className="watch-notification-content">
        <i className="fas fa-check-circle me-2"></i>
        {watchProducts[0].name} added to your collection!
        <button 
          onClick={() => navigate('/cart')} 
          className="watch-notification-btn"
        >
          View Cart
        </button>
      </div>
    </div>
  )}
</div>

      {/* Watch Products */}
      <div className="watch-section container my-5">
        <h2 className="watch-section-title text-center fw-bold mb-4">Trending Smartwatches</h2>
        <div className="row g-4">
          {watchProducts.map((watch) => (
            <div className="col-md-3 col-sm-6" key={watch.id}>
              <div className="watch-section-card">
                <img src={watch.image} alt={watch.name} className="watch-section-image" />
                <div className="watch-section-info">
                  <h5 className="watch-section-title">{watch.name}</h5>
                  <p className="watch-section-desc">{watch.description}</p>
                  <div className="watch-section-price">
                    <span className="watch-section-offer-price">₹{watch.price.toLocaleString()}</span>
                    <span className="watch-section-original-price">₹{watch.originalPrice.toLocaleString()}</span>
                  </div>
                  <div className="watch-section-button-group">
                    <button 
                      className="btn watch-section-buy-now"
                      onClick={() => handleBuyNow(watch)}
                    >
                      Buy Now
                    </button>
                    <button 
                      className="btn watch-section-add-cart"
                      onClick={() => handleAddToCart(watch)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PC Section */}
    {/* PC Section */}
<div className="container-fluid pc-section py-5">
  <div className="row align-items-center">
    <div className="col-md-6 text-center">
      <img src={PC} alt="Computer Components" className="img-fluid pc-image" />
    </div>
    <div className="col-md-6 text-center text-md-start pc-text">
      <h1 className="pc-title">Build the Beast</h1>
      <h3 className="pc-subtitle">Ultimate PC Components</h3>
      <p className="pc-description">
        Unleash maximum power with cutting-edge CPU, GPU, RAM, and ultra-fast SSDs. Designed for pro gamers, creators, and high-performance multitasking.
      </p>
      <ul className="pc-features">
        <li><i className="fas fa-microchip"></i> Latest Gen Processors</li>
        <li><i className="fas fa-memory"></i> High-Speed DDR5 RAM</li>
        <li><i className="fas fa-hdd"></i> NVMe SSD Storage</li>
        <li><i className="fas fa-fan"></i> RGB Cooling Solutions</li>
      </ul>
      <button 
        className="pc-button"
        onClick={() => {
          addToCart(pcProducts[0]); // Adds first PC component by default
          setShowPcAlert(true);
          setTimeout(() => setShowPcAlert(false), 3000);
        }}
      >
        <i className="fas fa-cart-plus me-2"></i> Build Your PC
      </button>
    </div>
  </div>

  {/* Floating Notification */}
  {showPcAlert && (
    <div className="pc-notification">
      <div className="pc-notification-content">
        <i className="fas fa-check-circle me-2"></i>
        {pcProducts[0].name} added to cart!
        <button 
          onClick={() => navigate('/cart')} 
          className="pc-notification-btn"
        >
          View Cart
        </button>
      </div>
    </div>
  )}
</div>

      

      {/* PC Showcase */}
      <div className="pc-power-station">
  <div className="featured-product">
    <div className="product-image-container">
      <img 
        src={selectedPC.image} 
        alt={selectedPC.name}
        className="product-image"
      />
      <div className="product-badge">HOT DEAL</div>
    </div>
    <div className="product-info">
      <h2>{selectedPC.name}</h2>
      <p className="specs">{selectedPC.description}</p>
      <p className="price">₹{selectedPC.price.toLocaleString()}</p>
      <div className="button-group">
        <button 
          className="buy-now"
          onClick={() => handleBuyNow(selectedPC)}
        >
          BUY NOW
        </button>
        <button 
          className="add-cart"
          onClick={() => handleAddToCart(selectedPC)}
        >
          ADD TO CART
        </button>
      </div>
    </div>
  </div>

  <div className="component-rack">
    <h3>PC POWER COMPONENTS</h3>
    <div className="thumbnails">
      {pcProducts.map(product => (
        <div 
          key={product.id}
          className={`thumbnail ${product.id === selectedPC.id ? 'active' : ''}`}
          onClick={() => setSelectedPC(product)}
        >
          <img 
            src={product.image} 
            alt={product.name}
            className="thumbnail-image"
          />
          <div className="thumbnail-info">
            <span className="thumb-name">{product.name}</span>
            <span className="thumb-price">₹{product.price.toLocaleString()}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

      {/* VR Section */}
<div className="container-fluid vr-section py-5">
  <div className="row align-items-center">
    <div className="col-md-6 vr-text text-center text-md-start">
      <h1 className="vr-title">Immerse in the Future</h1>
      <h3 className="vr-subtitle">Nova VR Box</h3>
      <p className="vr-description">
        Step into virtual reality like never before with the Nova VR Box.
        Powered with HD lenses, wide compatibility, and ultra comfort – it's time to transform your viewing experience.
      </p>
      <ul className="vr-features">
        <li><i className="fas fa-eye"></i> 120° Wide Field of View</li>
        <li><i className="fas fa-gamepad"></i> Bluetooth Gamepad Support</li>
        <li><i className="fas fa-film"></i> Theater-Like Immersion</li>
        <li><i className="fas fa-headset"></i> Soft Cushioning for Comfort</li>
      </ul>
      <button 
        className="vr-button"
        onClick={() => {
          addToCart(vrProduct);
          setShowVrAlert(true);
          setTimeout(() => setShowVrAlert(false), 3000);
        }}
      >
        <i className="fas fa-cart-plus me-2"></i> Experience Now
      </button>
    </div>
    <div className="col-md-6 text-center">
      <img src={Vr} alt="Nova VR" className="img-fluid vr-image" />
    </div>
  </div>

  {/* Floating Notification */}
  {showVrAlert && (
    <div className="vr-notification">
      <div className="vr-notification-content">
        <i className="fas fa-check-circle me-2"></i>
        {vrProduct.name} added to cart!
        <button 
          onClick={() => navigate('/cart')} 
          className="vr-notification-btn"
        >
          View Cart
        </button>
      </div>
    </div>
  )}
</div>


      {/* Why Choose Us */}
      <div className="container py-5 bg-light rounded">
        <h2 className="text-center mb-4">Why Choose Nova Gadget?</h2>
        <div className="row text-center">
          <div className="col-md-3">
            <i className="fas fa-shipping-fast fa-2x mb-2"></i>
            <p>Fast & Free Delivery</p>
          </div>
          <div className="col-md-3">
            <i className="fas fa-shield-alt fa-2x mb-2"></i>
            <p>100% Genuine Products</p>
          </div>
          <div className="col-md-3">
            <i className="fas fa-sync-alt fa-2x mb-2"></i>
            <p>Easy 7-Day Returns</p>
          </div>
          <div className="col-md-3">
            <i className="fas fa-headset fa-2x mb-2"></i>
            <p>24/7 Support</p>
          </div>
        </div>
      </div>

      {/* Countries Section */}
      <div className="country-section text-center py-5">
        <h2 className="section-title mb-3">Buy Products Over</h2>
        <h3 className="shipping-heading">Delivering Innovation Across Borders</h3>
        <p className="shipping-description">
          Our premium gadgets are shipped globally, ensuring fast and secure delivery to major countries.
          Whether you're in the bustling cities of the USA or the tech-savvy streets of Singapore, we bring cutting-edge technology right to your doorstep.
        </p>

        <div className="container">
          <div className="row justify-content-center">
            {countries.map((country, index) => (
              <div key={index} className="col-6 col-sm-4 col-md-2 mb-4">
                <div className="country-card">
                  <img src={country.image} alt={country.name} className="country" />
                  <div className="country-name">{country.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* React Life Cycle ..............................*/}
 {/* React Life Cycle - Cookie Consent */}
{/* {consent === null && (
  <div className="cookie-banner">
    <div className="cookie-content">
      <p>
        We use cookies to enhance your experience. By continuing, you agree to our 
        <a href="/cookie-policy"> Cookie Policy</a>.
      </p>
    </div>
    <div className="cookie-buttons">
      <button 
        className="cookie-decline"
        onClick={() => setConsent(false)}
      >
        Decline
      </button>
      <button 
        className="cookie-accept"
        onClick={() => setConsent(true)}
      >
        Accept
      </button>
    </div>
  </div>
)} */}





{/* Product Lifecycle Banner */}
{showNewProduct && (
  <div className="new-product-banner alert alert-warning fade-in">
    <button 
      onClick={() => setShowNewProduct(false)} 
      className="close-btn"
    >
      &times;
    </button>
    <h5>✨ New Arrival Spotlight ✨</h5>
    <p>
      Check out our <strong>iPhone 16 Pro</strong> - 
      <button 
        onClick={handleViewNow} // Updated handler
        className="btn btn-link p-0"
      >
        View now
      </button>
    </p>
  </div>
)}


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

export default NovaGadget;