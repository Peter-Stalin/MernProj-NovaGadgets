// AppRoutes.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LoginPage from './Login';
import RegisterPage from './Register';
import ProfilePage from './Profile';
import ForgotPasswordPage from './ForgotPassword';
import UserList from './UserList';
import UserDetail from './UserDetail';
import UserForm from './UserForm';
import ProtectedRoute from './ProtectedRoute';
import Navbar from './Navbar';

function AppRoutes() {
  return (
    <>
      <Navbar />
      <div className="app-container">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          
          <Route path="/profile" element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } />
          
          <Route path="/users" element={
            <ProtectedRoute>
              <UserList />
            </ProtectedRoute>
          } />
          
          <Route path="/users/new" element={
            <ProtectedRoute>
              <UserForm />
            </ProtectedRoute>
          } />
          
          <Route path="/users/:id" element={
            <ProtectedRoute>
              <UserDetail />
            </ProtectedRoute>
          } />
          
          <Route path="/users/edit/:id" element={
            <ProtectedRoute>
              <UserForm />
            </ProtectedRoute>
          } />
          
          <Route path="/" element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </>
  );
}

export default AppRoutes;