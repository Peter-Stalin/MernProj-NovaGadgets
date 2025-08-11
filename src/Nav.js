import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaUser, FaTimes, FaSignOutAlt } from 'react-icons/fa';
import { BsCart, BsList, BsChevronDown } from 'react-icons/bs';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';
import './Nav.css';

function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    document.body.style.overflow = isMobileMenuOpen ? 'auto' : 'hidden';
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsUserDropdownOpen(false);
  };

  return (
    <header className="sticky-nav">
      <div className="nav-container">
        <div className="logo">
          <Link to="/" className="logo-link" aria-label="NOVA-GADGETS Home">
            <span className="gradient-text">NOVA-GADGETS</span>
          </Link>
        </div>

        <div className="search-container">
          <form role="search" className="search-bar">
            <input 
              type="text" 
              placeholder="Search products..." 
              className="search-input"
              aria-label="Search products"
            />
            <button type="submit" className="search-button" aria-label="Search">
              <FaSearch className="search-icon" />
            </button>
          </form>
        </div>

        <nav className="main-nav" aria-label="Main navigation">
          <ul className="nav-links">
            <li><Link to="/" className="nav-link">Home</Link></li>
            <li><Link to="/products" className="nav-link">Products</Link></li>
            <li><Link to="/deals" className="nav-link">Deals</Link></li>
            <li><Link to="/about" className="nav-link">About</Link></li>
            <li><Link to="/contact" className="nav-link">Contact Us</Link></li>
          </ul>
        </nav>

        <div className="nav-icons">
          <div className="user-dropdown-container">
            {user ? (
              <div className="user-profile">
                <button 
                  className="icon-link user-button" 
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  aria-label="User menu"
                  aria-expanded={isUserDropdownOpen}
                >
                  <FaUser className="nav-icon" />

                  {/* <span className="user-name">{user.name.split(' ')[0]}</span> */}
                 <span className="user-name">
  {user?.name ? user.name.split(' ')[0] : 'User'}
</span>


                  <BsChevronDown className={`dropdown-arrow ${isUserDropdownOpen ? 'open' : ''}`} />
                </button>
                {isUserDropdownOpen && (
                  <div className="user-dropdown">
                    <Link to="/profile" onClick={() => setIsUserDropdownOpen(false)}>
                      My Profile
                    </Link>
                    <Link to="/orders" onClick={() => setIsUserDropdownOpen(false)}>
                      My Orders
                    </Link>
                    <button onClick={handleLogout}>
                      <FaSignOutAlt /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="icon-link" aria-label="Login">
                <FaUser className="nav-icon" />
              </Link>
            )}
          </div>
          
          <Link to="/cart" className="icon-link cart-icon" aria-label="Shopping cart">
            <BsCart className="nav-icon" />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>
        </div>

        <button 
          className="mobile-menu-button" 
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <FaTimes /> : <BsList />}
        </button>
      </div>

      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`} aria-hidden={!isMobileMenuOpen}>
        <ul className="mobile-nav-links">
          <li><Link to="/" onClick={closeMobileMenu} className="mobile-link">Home</Link></li>
          <li><Link to="/products" onClick={closeMobileMenu} className="mobile-link">Products</Link></li>
          <li><Link to="/deals" onClick={closeMobileMenu} className="mobile-link">Deals</Link></li>
          <li><Link to="/about" onClick={closeMobileMenu} className="mobile-link">About</Link></li>
          <li><Link to="/contact" onClick={closeMobileMenu} className="mobile-link">Contact Us</Link></li>
          
          <li className="user-section">
            {user ? (
              <>
                <Link to="/profile" onClick={closeMobileMenu} className="mobile-link">
                  <FaUser style={{ marginRight: '0.5rem' }} /> My Profile
                </Link>
                <Link to="/orders" onClick={closeMobileMenu} className="mobile-link">
                  My Orders
                </Link>
                <button 
                  onClick={() => { handleLogout(); closeMobileMenu(); }} 
                  className="logout-button"
                >
                  <FaSignOutAlt /> Logout
                </button>
              </>
            ) : (
              <Link to="/login" onClick={closeMobileMenu} className="mobile-link">
                <FaUser style={{ marginRight: '0.5rem' }} /> Login
              </Link>
            )}
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navigation;