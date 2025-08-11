import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Loading component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
      <p className="text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  </div>
);

// Protected Route Component
const ProtectedRoute = ({ 
  children, 
  requireAuth = true, 
  allowedRoles = [], 
  redirectTo = '/login',
  fallbackComponent = null 
}) => {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (loading) {
    return <LoadingSpinner />;
  }

  // If authentication is not required, render children
  if (!requireAuth) {
    return children;
  }

  // If user is not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // If specific roles are required, check user role
  if (allowedRoles.length > 0 && user) {
    const hasRequiredRole = allowedRoles.includes(user.role);
    
    if (!hasRequiredRole) {
      // Redirect based on user role
      let redirectPath = '/dashboard';
      
      if (user.role === 'admin') {
        redirectPath = '/admin/dashboard';
      } else if (user.role === 'facility_owner') {
        redirectPath = '/facility/dashboard';
      }
      
      return <Navigate to={redirectPath} replace />;
    }
  }

  // If all checks pass, render children
  return children;
};

// Role-specific protected routes
export const UserRoute = ({ children }) => (
  <ProtectedRoute allowedRoles={['user']} redirectTo="/dashboard">
    {children}
  </ProtectedRoute>
);

export const FacilityOwnerRoute = ({ children }) => (
  <ProtectedRoute allowedRoles={['facility_owner']} redirectTo="/facility/dashboard">
    {children}
  </ProtectedRoute>
);

export const AdminRoute = ({ children }) => (
  <ProtectedRoute allowedRoles={['admin']} redirectTo="/admin/dashboard">
    {children}
  </ProtectedRoute>
);

export const OwnerOrAdminRoute = ({ children }) => (
  <ProtectedRoute allowedRoles={['facility_owner', 'admin']} redirectTo="/dashboard">
    {children}
  </ProtectedRoute>
);

// Public route that redirects authenticated users
export const PublicRoute = ({ children, redirectAuthenticated = false, redirectPath = '/dashboard' }) => {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (redirectAuthenticated && isAuthenticated && user) {
    // Redirect based on user role
    let path = redirectPath;
    
    if (user.role === 'admin') {
      path = '/admin/dashboard';
    } else if (user.role === 'facility_owner') {
      path = '/facility/dashboard';
    } else if (user.role === 'user') {
      path = '/dashboard';
    }
    
    return <Navigate to={path} replace />;
  }

  return children;
};

export default ProtectedRoute;
