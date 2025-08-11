import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import './Auth.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setIsClicked(true);
  //   setIsLoading(true);
    
  //   try {
  //     if (await login(email, password)) {
  //       navigate('/profile');
  //     } else {
  //       setError('Invalid email or password');
  //       document.querySelectorAll('.login-input-group').forEach(group => {
  //         group.classList.add('login-input-group--error');
  //         setTimeout(() => group.classList.remove('login-input-group--error'), 1000);
  //       });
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

  try {
    const response = await fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Login failed');
    }

    // Save token and user data
    localStorage.setItem('token', data.token);
    login(data.user, data.token); // From your AuthContext
    navigate('/profile');
    
  } catch (err) {
    setError(err.message);
  } finally {
    setIsLoading(false);
  }
};

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-page-container">
      <div className="login-card-wrapper">
        <div className="login-card">
          <div className="login-card-header">
            <h2 className="login-title">Welcome Back</h2>
            <p className="login-subtitle">Sign in to your account</p>
          </div>

          {error && (
            <div className="login-error-message">
              <span className="login-error-icon">⚠️</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className={`login-input-group ${error ? 'login-input-group--error' : ''}`}>
              <input
                type="email"
                id="login-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="login-input-field"
                placeholder=" "
                disabled={isLoading}
              />
              <label htmlFor="login-email" className="login-input-label">
                <span className="login-label-text">Email Address</span>
                <span className="login-required-marker">*</span>
              </label>
              <div className="login-input-focus-indicator"></div>
            </div>

            <div className={`login-input-group ${error ? 'login-input-group--error' : ''}`}>
              <input
                type={showPassword ? "text" : "password"}
                id="login-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="login-input-field"
                placeholder=" "
                disabled={isLoading}
              />
              <label htmlFor="login-password" className="login-input-label">
                <span className="login-label-text">Password</span>
                <span className="login-required-marker">*</span>
              </label>
              <div className="login-input-focus-indicator"></div>
              <button
                type="button"
                className="login-password-toggle"
                onClick={togglePasswordVisibility}
                aria-label={showPassword ? "Hide password" : "Show password"}
                disabled={isLoading}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>

            <button
              type="submit"
              className={`login-submit-button ${isLoading ? 'login-submit-button--loading' : ''} ${isClicked ? 'login-submit-button--clicked' : ''}`}
              disabled={isLoading}
              onMouseDown={() => setIsClicked(true)}
              onMouseUp={() => setIsClicked(false)}
              onMouseLeave={() => setIsClicked(false)}
            >
              <span className="login-button-text">
                {isLoading ? 'Authenticating...' : 'Login'}
              </span>
              {isLoading && (
                <span className="login-button-spinner"></span>
              )}
            </button>
          </form>

          <div className="login-footer-links">
            <div className="login-footer-link-item">
              <span className="login-footer-text">New user?</span>
              <Link to="/register" className="login-footer-link">
                Create account
              </Link>
            </div>
            <div className="login-footer-link-item">
              <Link to="/forgotpassword" className="login-footer-link">
                Forgot password?
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;