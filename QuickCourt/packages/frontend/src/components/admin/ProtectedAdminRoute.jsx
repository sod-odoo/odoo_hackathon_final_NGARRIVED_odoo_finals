import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import AdminLogin from '../../pages/admin/AdminLogin';

const ProtectedAdminRoute = ({ children }) => {
  const { isAuthenticated, loading, error } = useAdminAuth();
  const location = useLocation();

  console.log('ProtectedAdminRoute: State:', { isAuthenticated, loading, error, pathname: location.pathname });

  if (loading) {
    // Show loading spinner while checking authentication
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Checking authentication...</p>
          <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Please wait while we verify your admin privileges</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    console.log('ProtectedAdminRoute: User not authenticated, showing login');
    // Redirect to admin login if not authenticated
    return <AdminLogin />;
  }

  console.log('ProtectedAdminRoute: User authenticated, rendering protected content');
  // Render the protected content if authenticated
  return children;
};

export default ProtectedAdminRoute;
