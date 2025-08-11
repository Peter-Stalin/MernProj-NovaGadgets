import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(true);

  // Check for valid token on initial load
  useEffect(() => {
    const verifyToken = async () => {
      try {
        if (token) {
          const res = await axios.get('http://localhost:5000/api/users/profile', {
            headers: {
              'x-auth-token': token
            }
          });
          setUser(res.data.user);
          localStorage.setItem('token', token);
        }
      } catch (err) {
        console.error('Token verification failed:', err);
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    verifyToken();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await axios.post('http://localhost:5000/api/users/login', {
        email,
        password
      });
      
      setUser(res.data.user);
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
      return true;
    } catch (err) {
      console.error('Login failed:', err.response?.data || err.message);
      throw err.response?.data || { message: 'Login failed' };
    }
  };

  const register = async (userData) => {
    try {
      const res = await axios.post('http://localhost:5000/api/users/register', userData);
      
      setUser(res.data.user);
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
      return true;
    } catch (err) {
      console.error('Registration failed:', err.response?.data || err.message);
      throw err.response?.data || { message: 'Registration failed' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    // Removed navigate from here - components will handle navigation
  };

  const updateProfile = async (updatedData) => {
    try {
      const res = await axios.put(
        'http://localhost:5000/api/users/profile',
        updatedData,
        {
          headers: {
            'x-auth-token': token
          }
        }
      );
      
      setUser(res.data.user);
      return res.data;
    } catch (err) {
      console.error('Profile update failed:', err.response?.data || err.message);
      throw err.response?.data || { message: 'Profile update failed' };
    }
  };

  const deleteAccount = async () => {
    try {
      await axios.delete('http://localhost:5000/api/users/profile', {
        headers: {
          'x-auth-token': token
        }
      });
      
      logout();
      return true;
    } catch (err) {
      console.error('Account deletion failed:', err.response?.data || err.message);
      throw err.response?.data || { message: 'Account deletion failed' };
    }
  };

  const value = {
    user,
    token,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
    deleteAccount
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}