import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userFullName, setUserFullName] = useState('');
  const [accessToken, setAccessToken] = useState('');

  // Check authentication status on mount
  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const role = localStorage.getItem('userRole');
    const email = localStorage.getItem('userEmail');
    const fullName = localStorage.getItem('userFullName');
    
    console.log('AuthContext useEffect - checking localStorage:', { token: !!token, role, email, fullName });
    
    if (token && role && email) {
      console.log('AuthContext useEffect - setting authenticated state');
      setIsLoggedIn(true);
      setUserRole(role);
      setUserEmail(email);
      setUserFullName(fullName || '');
      setAccessToken(token);
    } else {
      console.log('AuthContext useEffect - no valid auth data found');
    }
  }, []);

  // Login function
  const login = (role, email, fullName, token) => {
    console.log('AuthContext.login called with:', { role, email, fullName, token });
    
    localStorage.setItem('userRole', role);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userFullName', fullName || '');
    if (token) {
      localStorage.setItem('accessToken', token);
      setAccessToken(token);
    }
    
    setIsLoggedIn(true);
    setUserRole(role);
    setUserEmail(email);
    setUserFullName(fullName || '');
    
    console.log('AuthContext state updated:', { role, email, fullName, isLoggedIn: true });
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userFullName');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userData');
    
    setIsLoggedIn(false);
    setUserRole('');
    setUserEmail('');
    setUserFullName('');
    setAccessToken('');
  };

  // Get auth token
  const getAuthToken = () => {
    return accessToken || localStorage.getItem('accessToken');
  };

  // Check if user is a customer
  const isCustomer = () => userRole === 'user';
  
  // Check if user is a facility owner
  const isFacilityOwner = () => userRole === 'facility_owner';
  
  // Check if user is an admin
  const isAdmin = () => userRole === 'admin';

  const value = {
    isLoggedIn,
    userRole,
    userEmail,
    userFullName,
    accessToken,
    isCustomer,
    isFacilityOwner,
    isAdmin,
    login,
    logout,
    getAuthToken
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
