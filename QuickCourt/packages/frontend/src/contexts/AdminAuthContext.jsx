import React, { createContext, useContext, useState, useEffect } from 'react';
import adminService from '../services/adminService';

const AdminAuthContext = createContext();

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};

export const AdminAuthProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if admin is authenticated on mount
  useEffect(() => {
    console.log('AdminAuthContext: Checking authentication on mount');
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      console.log('AdminAuthContext: Starting auth check');
      setLoading(true);
      setError(null);
      
      // Check if we have a token first
      const token = localStorage.getItem('adminToken') || localStorage.getItem('userToken');
      if (!token) {
        console.log('AdminAuthContext: No token found, user not authenticated');
        setAdminUser(null);
        setLoading(false);
        return;
      }

      console.log('AdminAuthContext: Token found, validating with backend');
      const user = await adminService.checkAdminAuth();
      console.log('AdminAuthContext: Auth check successful, user:', user);
      setAdminUser(user);
    } catch (err) {
      console.error('AdminAuthContext: Auth check failed:', err);
      setError(err.message);
      setAdminUser(null);
      // Clear invalid tokens
      localStorage.removeItem('adminToken');
      localStorage.removeItem('userToken');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      console.log('AdminAuthContext: Starting login for:', email);
      setLoading(true);
      setError(null);
      
      const data = await adminService.adminLogin(email, password);
      console.log('AdminAuthContext: Login successful, setting user:', data.user);
      setAdminUser(data.user);
      return data;
    } catch (err) {
      console.error('AdminAuthContext: Login failed:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    console.log('AdminAuthContext: Logging out user');
    adminService.logout();
    setAdminUser(null);
    setError(null);
  };

  const updateProfile = async (profileData) => {
    try {
      setLoading(true);
      setError(null);
      const data = await adminService.updateProfile(profileData);
      setAdminUser(data.user);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async (currentPassword, newPassword) => {
    try {
      setLoading(true);
      setError(null);
      const data = await adminService.changePassword(currentPassword, newPassword);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    adminUser,
    loading,
    error,
    login,
    logout,
    updateProfile,
    changePassword,
    checkAuth,
    isAuthenticated: !!adminUser
  };

  console.log('AdminAuthContext: Current state:', { 
    adminUser: !!adminUser, 
    loading, 
    error, 
    isAuthenticated: !!adminUser 
  });

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
};
