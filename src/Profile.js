// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//   name: String,
//   email: { type: String, unique: true },
//   phone: String,
//   address: String,
//   password: String,
// });

// module.exports = mongoose.model('User', userSchema);


import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

function ProfilePage() {
  const { user, setUser, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:5000/api/users/${user.email}`, formData);
      setUser(res.data.user);
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to update profile');
      console.error(err);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete your account? This cannot be undone.')) {
      try {
        await axios.delete(`http://localhost:5000/api/users/${user.email}`);
        logout();
        navigate('/');
      } catch (err) {
        setError('Failed to delete account');
        console.error(err);
      }
    }
  };

  return (
    <div className="profile-container">
      <h2>Your Profile</h2>
      
      {error && <div className="profile-error">{error}</div>}
      {success && <div className="profile-success">{success}</div>}

      {isEditing ? (
        <form onSubmit={handleUpdate} className="profile-form">
          <div className="profile-input-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="profile-input-group">
            <label>Phone:</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="profile-input-group">
            <label>Address:</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              rows="3"
            />
          </div>
          
          <div className="profile-buttons">
            <button type="submit" className="profile-save-btn">
              Save Changes
            </button>
            <button 
              type="button" 
              className="profile-cancel-btn"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="profile-info">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Address:</strong> {user.address}</p>
          
          <div className="profile-buttons">
            <button 
              onClick={() => setIsEditing(true)}
              className="profile-edit-btn"
            >
              Edit Profile
            </button>
            <button 
              onClick={handleDelete}
              className="profile-delete-btn"
            >
              Delete Account
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProfilePage;