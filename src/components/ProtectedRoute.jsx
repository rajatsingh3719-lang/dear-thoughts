import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // 1. Check if user is logged in
  // In a real app, you check a token in localStorage or Context
  // For now, we'll use a temporary "flag" to test it.
  const isAuthenticated = localStorage.getItem('userToken'); 

  if (!isAuthenticated) {
    // 2. If not logged in, force them to Login page
    return <Navigate to="/login" replace />;
  }

  // 3. If logged in, show the Dashboard/Page
  return children;
};

export default ProtectedRoute;