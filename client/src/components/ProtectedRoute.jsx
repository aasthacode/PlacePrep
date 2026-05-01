import React from 'react';
import { Navigate } from 'react-router-dom';
import useAppStore from '../store/useAppStore';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAppStore();

  if (isLoading) {
    return <div className="flex-grow flex items-center justify-center p-8 text-on-surface-variant"><span className="material-symbols-outlined animate-spin mr-2">refresh</span> Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
