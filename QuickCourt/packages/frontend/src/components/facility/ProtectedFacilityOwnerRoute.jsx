import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const ProtectedFacilityOwnerRoute = ({ children }) => {
  const { isLoggedIn, userRole } = useAuth();

  // Debug logging
  console.log('ProtectedFacilityOwnerRoute - isLoggedIn:', isLoggedIn, 'userRole:', userRole);
  
  // Fallback: Check localStorage directly if AuthContext hasn't been updated yet
  const localStorageRole = localStorage.getItem('userRole');
  const localStorageToken = localStorage.getItem('accessToken');
  const hasLocalStorageAuth = localStorageToken && localStorageRole;
  
  console.log('ProtectedFacilityOwnerRoute - localStorage check:', {
    role: localStorageRole,
    token: !!localStorageToken,
    hasLocalStorageAuth
  });

  // Check if user is logged in and has facility owner role
  if (!isLoggedIn && !hasLocalStorageAuth) {
    console.log('Redirecting to login - user not logged in');
    return <Navigate to="/login" replace />;
  }

  // Use AuthContext role if available, otherwise fallback to localStorage
  const currentRole = userRole || localStorageRole;
  
  if (currentRole !== 'facility_owner') {
    console.log('Redirecting to landing page - user role is:', currentRole, 'expected: facility_owner');
    return <Navigate to="/" replace />;
  }

  console.log('Access granted to facility owner route');
  return children;
};

export default ProtectedFacilityOwnerRoute;
