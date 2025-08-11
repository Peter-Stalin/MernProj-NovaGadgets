import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from './AuthContext';
import './Auth.css';

function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const { setUser } = useAuth(); // assuming setUser is provided in AuthContext
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setIsClicked(true);
  //   setIsLoading(true);
  //   setError('');

  //   if (formData.password !== formData.confirmPassword) {
  //     setError('Passwords do not match');
  //     document.querySelectorAll('.register-password-input').forEach(input => {
  //       input.closest('.register-input-group').classList.add('register-input-group--error');
  //     });
  //     setIsLoading(false);
  //     setIsClicked(false);
  //     return;
  //   }

  //   try {
  //     const res = await axios.post('http://localhost:5000/api/users/register', {
  //       name: formData.name,
  //       email: formData.email,
  //       phone: formData.phone,
  //       address: formData.address,
  //       password: formData.password
  //     });

  //     if (res.status === 201) {
  //       setUser(res.data); // save logged in user in context
  //       navigate('/profile');
  //     }
  //   } catch (err) {
  //     if (err.response && err.response.status === 409) {
  //       setError('Email already registered');
  //       document.querySelector('.register-email-input')
  //         .closest('.register-input-group')
  //         .classList.add('register-input-group--error');
  //     } else {
  //       setError('Registration failed');
  //       console.error(err);
  //     }
  //   } finally {
  //     setIsLoading(false);
  //     setIsClicked(false);
  //   }
  // };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setError('');

  if (formData.password !== formData.confirmPassword) {
    setError('Passwords do not match');
    setIsLoading(false);
    return;
  }

  try {
    const response = await fetch('http://localhost:5000/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        password: formData.password
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Registration failed');
    }

    // Save token and user data
    localStorage.setItem('token', data.token);
    setUser(data.user); // From your AuthContext
    navigate('/profile');
    
  } catch (err) {
    setError(err.message);
  } finally {
    setIsLoading(false);
  }
};

  const togglePasswordVisibility = (field) => {
    if (field === 'password') {
      setShowPassword(!showPassword);
    } else {
      setShowConfirmPassword(!showConfirmPassword);
    }
  };

  return (
    <div className="register-page-container">
      <div className="register-card-wrapper">
        <div className="register-card">
          <div className="register-card-header">
            <h2 className="register-title">Create Account</h2>
            <p className="register-subtitle">Join our community</p>
          </div>

          {error && (
            <div className="register-error-message">
              <span className="register-error-icon">⚠️</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="register-form">
            <div className="register-input-group">
              <input
                type="text"
                id="register-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="register-input-field"
                placeholder=" "
                disabled={isLoading}
              />
              <label htmlFor="register-name" className="register-input-label">
                <span className="register-label-text">Full Name</span>
                <span className="register-required-marker">*</span>
              </label>
              <div className="register-input-focus-indicator"></div>
            </div>

            <div className={`register-input-group ${error === 'Email already registered' ? 'register-input-group--error' : ''}`}>
              <input
                type="email"
                id="register-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="register-input-field register-email-input"
                placeholder=" "
                disabled={isLoading}
              />
              <label htmlFor="register-email" className="register-input-label">
                <span className="register-label-text">Email Address</span>
                <span className="register-required-marker">*</span>
              </label>
              <div className="register-input-focus-indicator"></div>
            </div>

            <div className="register-input-group">
              <input
                type="tel"
                id="register-phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="register-input-field"
                placeholder=" "
                disabled={isLoading}
              />
              <label htmlFor="register-phone" className="register-input-label">
                <span className="register-label-text">Phone Number</span>
                <span className="register-required-marker">*</span>
              </label>
              <div className="register-input-focus-indicator"></div>
            </div>

            <div className="register-input-group">
              <textarea
                id="register-address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="register-textarea-field"
                placeholder=" "
                rows="3"
                disabled={isLoading}
              />
              <label htmlFor="register-address" className="register-input-label">
                <span className="register-label-text">Address</span>
                <span className="register-required-marker">*</span>
              </label>
              <div className="register-input-focus-indicator"></div>
            </div>

            <div className={`register-input-group ${error === 'Passwords do not match' ? 'register-input-group--error' : ''}`}>
              <input
                type={showPassword ? "text" : "password"}
                id="register-password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength="6"
                className="register-input-field register-password-input"
                placeholder=" "
                disabled={isLoading}
              />
              <label htmlFor="register-password" className="register-input-label">
                <span className="register-label-text">Password</span>
                <span className="register-required-marker">*</span>
              </label>
              <div className="register-input-focus-indicator"></div>
              <button
                type="button"
                className="register-password-toggle"
                onClick={() => togglePasswordVisibility('password')}
                aria-label={showPassword ? "Hide password" : "Show password"}
                disabled={isLoading}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>

            <div className={`register-input-group ${error === 'Passwords do not match' ? 'register-input-group--error' : ''}`}>
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="register-confirm-password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="register-input-field register-password-input"
                placeholder=" "
                disabled={isLoading}
              />
              <label htmlFor="register-confirm-password" className="register-input-label">
                <span className="register-label-text">Confirm Password</span>
                <span className="register-required-marker">*</span>
              </label>
              <div className="register-input-focus-indicator"></div>
              <button
                type="button"
                className="register-password-toggle"
                onClick={() => togglePasswordVisibility('confirmPassword')}
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                disabled={isLoading}
              >
                {showConfirmPassword ? '🙈' : '👁️'}
              </button>
            </div>

            <button
              type="submit"
              className={`register-submit-button ${isLoading ? 'register-submit-button--loading' : ''} ${isClicked ? 'register-submit-button--clicked' : ''}`}
              disabled={isLoading}
              onMouseDown={() => setIsClicked(true)}
              onMouseUp={() => setIsClicked(false)}
              onMouseLeave={() => setIsClicked(false)}
            >
              <span className="register-button-text">
                {isLoading ? 'Creating Account...' : 'Register'}
              </span>
              {isLoading && (
                <span className="register-button-spinner"></span>
              )}
            </button>
          </form>

          <div className="register-footer-links">
            <div className="register-footer-link-item">
              <span className="register-footer-text">Already have an account?</span>
              <Link to="/login" className="register-footer-link">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;