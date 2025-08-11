//  import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import './Auth.css';

// function ForgotPasswordPage() {
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');
//   const [error, setError] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [isClicked, setIsClicked] = useState(false);
//   const [newPassword, setNewPassword] = useState('');
//   const [step, setStep] = useState(1);
//   const navigate = useNavigate();

//   const handleRequest = async (e) => {
//     e.preventDefault();
//     setIsClicked(true);
//     setIsLoading(true);
//     setError('');
//     setMessage('');

//     if (!email) {
//       setError('Please enter your email address');
//       setIsLoading(false);
//       setIsClicked(false);
//       return;
//     }

//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       setError('Please enter a valid email address');
//       setIsLoading(false);
//       setIsClicked(false);
//       return;
//     }

//     try {
//       const res = await axios.get(`http://localhost:5000/api/users/${email}`);
//       if (res.data) {
//         setStep(2);
//       }
//     } catch (err) {
//       setError('Email not found');
//       console.error(err);
//     } finally {
//       setIsLoading(false);
//       setIsClicked(false);
//     }
//   };

//   const handleReset = async (e) => {
//     e.preventDefault();
//     setIsClicked(true);
//     setIsLoading(true);
//     setError('');
//     setMessage('');

//     if (!newPassword || newPassword.length < 6) {
//       setError('Password must be at least 6 characters');
//       setIsLoading(false);
//       setIsClicked(false);
//       return;
//     }

//     try {
//       const res = await axios.post('http://localhost:5000/api/users/reset-password', {
//         email,
//         newPassword
//       });

//       // ✅ Updated part
//       if (res.data.success) {
//         setMessage('Password successfully reset. Redirecting to login...');
//         setTimeout(() => navigate('/login'), 2000);
//       } else {
//         setError('Failed to reset password.');
//       }
//     } catch (err) {
//       setError('Error resetting password');
//       console.error(err);
//     } finally {
//       setIsLoading(false);
//       setIsClicked(false);
//     }
//   };

//   return (
//     <div className="reset-page-container">
//       <div className="reset-card-wrapper">
//         <div className="reset-card">
//           <div className="reset-card-header">
//             <h2 className="reset-title">Reset Password</h2>
//             <p className="reset-subtitle">
//               {step === 1 ? 'Enter your email to verify' : 'Enter new password to reset'}
//             </p>
//           </div>

//           {message && (
//             <div className="reset-success-message">
//               <span className="reset-success-icon">✓</span>
//               {message}
//             </div>
//           )}

//           {error && (
//             <div className="reset-error-message">
//               <span className="reset-error-icon">⚠️</span>
//               {error}
//             </div>
//           )}

//           {step === 1 && (
//             <form onSubmit={handleRequest} className="reset-form">
//               <div className={`reset-input-group ${error ? 'reset-input-group--error' : ''}`}>
//                 <input
//                   type="email"
//                   id="reset-email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                   className="reset-input-field reset-email-input"
//                   placeholder=" "
//                   disabled={isLoading}
//                 />
//                 <label htmlFor="reset-email" className="reset-input-label">
//                   <span className="reset-label-text">Email Address</span>
//                   <span className="reset-required-marker">*</span>
//                 </label>
//                 <div className="reset-input-focus-indicator"></div>
//               </div>

//               <button
//                 type="submit"
//                 className={`reset-submit-button ${isLoading ? 'reset-submit-button--loading' : ''} ${isClicked ? 'reset-submit-button--clicked' : ''}`}
//                 disabled={isLoading}
//                 onMouseDown={() => setIsClicked(true)}
//                 onMouseUp={() => setIsClicked(false)}
//                 onMouseLeave={() => setIsClicked(false)}
//               >
//                 <span className="reset-button-text">
//                   {isLoading ? 'Verifying...' : 'Verify Email'}
//                 </span>
//               </button>
//             </form>
//           )}

//           {step === 2 && (
//             <form onSubmit={handleReset} className="reset-form">
//               <div className="reset-input-group">
//                 <input
//                   type="password"
//                   id="new-password"
//                   value={newPassword}
//                   onChange={(e) => setNewPassword(e.target.value)}
//                   required
//                   className="reset-input-field"
//                   placeholder=" "
//                   disabled={isLoading}
//                 />
//                 <label htmlFor="new-password" className="reset-input-label">
//                   <span className="reset-label-text">New Password</span>
//                   <span className="reset-required-marker">*</span>
//                 </label>
//                 <div className="reset-input-focus-indicator"></div>
//               </div>

//               <button
//                 type="submit"
//                 className={`reset-submit-button ${isLoading ? 'reset-submit-button--loading' : ''} ${isClicked ? 'reset-submit-button--clicked' : ''}`}
//                 disabled={isLoading}
//                 onMouseDown={() => setIsClicked(true)}
//                 onMouseUp={() => setIsClicked(false)}
//                 onMouseLeave={() => setIsClicked(false)}
//               >
//                 <span className="reset-button-text">
//                   {isLoading ? 'Resetting...' : 'Reset Password'}
//                 </span>
//               </button>
//             </form>
//           )}

//           <div className="reset-footer-links">
//             <div className="reset-footer-link-item">
//               <span className="reset-footer-text">Remember your password?</span>
//               <Link to="/login" className="reset-footer-link">
//                 Return to Login
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// export default ForgotPasswordPage;







import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

function ForgotPasswordPage() {

  console.log('ForgotPassword component mounted'); 

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  // const handleRequest = async (e) => {
  //   e.preventDefault();
  //   setIsClicked(true);
  //   setIsLoading(true);
  //   setError('');
  //   setMessage('');

  //   if (!email) {
  //     setError('Please enter your email address');
  //     setIsLoading(false);
  //     setIsClicked(false);
  //     return;
  //   }

  //   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  //     setError('Please enter a valid email address');
  //     setIsLoading(false);
  //     setIsClicked(false);
  //     return;
  //   }

  //   try {
  //     const res = await axios.get(`http://localhost:5000/api/users/${email}`);
  //     if (res.data) {
  //       setStep(2);
  //     }
  //   } catch (err) {
  //     setError('Email not found');
  //     console.error(err);
  //   } finally {
  //     setIsLoading(false);
  //     setIsClicked(false);
  //   }
  // };

  const handleRequest = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setError('');
  setMessage('');

  try {
    const response = await fetch('http://localhost:5000/api/users/verify-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Email verification failed');
    }

    setStep(2); // Move to password reset step
    setMessage('Email verified. Please set a new password.');
    
  } catch (err) {
    setError(err.message);
  } finally {
    setIsLoading(false);
  }
};

  // const handleReset = async (e) => {
  //   e.preventDefault();
  //   setIsClicked(true);
  //   setIsLoading(true);
  //   setError('');
  //   setMessage('');

  //   if (!newPassword || newPassword.length < 6) {
  //     setError('Password must be at least 6 characters');
  //     setIsLoading(false);
  //     setIsClicked(false);
  //     return;
  //   }

  //   try {
  //     const res = await axios.post('http://localhost:5000/api/users/reset-password', {
  //       email,
  //       newPassword
  //     });

  //     if (res.data.success) {
  //       setMessage('Password successfully reset. Redirecting to login...');
  //       setTimeout(() => navigate('/login'), 2000);
  //     } else {
  //       setError('Failed to reset password.');
  //     }
  //   } catch (err) {
  //     setError('Error resetting password');
  //     console.error(err);
  //   } finally {
  //     setIsLoading(false);
  //     setIsClicked(false);
  //   }
  // };

  const handleReset = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setError('');
  setMessage('');

  try {
    const response = await fetch('http://localhost:5000/api/users/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, newPassword })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Password reset failed');
    }

    setMessage('Password successfully reset. Redirecting to login...');
    setTimeout(() => navigate('/login'), 2000);
    
  } catch (err) {
    setError(err.message);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="auth-page-container">
      <div className="auth-card-wrapper">
        <div className="auth-card">
          <div className="auth-card-header">
            <h2 className="auth-title">Reset Password</h2>
            <p className="auth-subtitle">
              {step === 1 ? 'Enter your email to verify' : 'Enter new password to reset'}
            </p>
          </div>

          {message && (
            <div className="auth-success-message">
              <span className="auth-success-icon">✓</span>
              {message}
            </div>
          )}

          {error && (
            <div className="auth-error-message">
              <span className="auth-error-icon">⚠️</span>
              {error}
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleRequest} className="auth-form">
              <div className={`auth-input-group ${error ? 'auth-input-group--error' : ''}`}>
                <input
                  type="email"
                  id="reset-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="auth-input-field"
                  placeholder=" "
                  disabled={isLoading}
                />
                <label htmlFor="reset-email" className="auth-input-label">
                  <span className="auth-label-text">Email Address</span>
                  <span className="auth-required-marker">*</span>
                </label>
                <div className="auth-input-focus-indicator"></div>
              </div>

              <button
                type="submit"
                className={`auth-submit-button ${isLoading ? 'auth-submit-button--loading' : ''} ${isClicked ? 'auth-submit-button--clicked' : ''}`}
                disabled={isLoading}
                onMouseDown={() => setIsClicked(true)}
                onMouseUp={() => setIsClicked(false)}
                onMouseLeave={() => setIsClicked(false)}
              >
                <span className="auth-button-text">
                  {isLoading ? 'Verifying...' : 'Verify Email'}
                </span>
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleReset} className="auth-form">
              <div className="auth-input-group">
                <input
                  type="password"
                  id="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength="6"
                  className="auth-input-field"
                  placeholder=" "
                  disabled={isLoading}
                />
                <label htmlFor="new-password" className="auth-input-label">
                  <span className="auth-label-text">New Password</span>
                  <span className="auth-required-marker">*</span>
                </label>
                <div className="auth-input-focus-indicator"></div>
              </div>

              <button
                type="submit"
                className={`auth-submit-button ${isLoading ? 'auth-submit-button--loading' : ''} ${isClicked ? 'auth-submit-button--clicked' : ''}`}
                disabled={isLoading}
                onMouseDown={() => setIsClicked(true)}
                onMouseUp={() => setIsClicked(false)}
                onMouseLeave={() => setIsClicked(false)}
              >
                <span className="auth-button-text">
                  {isLoading ? 'Resetting...' : 'Reset Password'}
                </span>
              </button>
            </form>
          )}

          <div className="auth-footer-links">
            <div className="auth-footer-link-item">
              <span className="auth-footer-text">Remember your password?</span>
              <Link to="/login" className="auth-footer-link">
                Return to Login
              </Link>
            </div>
          </div>
        </div>
      </div>
      
    </div>
    
  );
}

export default ForgotPasswordPage;