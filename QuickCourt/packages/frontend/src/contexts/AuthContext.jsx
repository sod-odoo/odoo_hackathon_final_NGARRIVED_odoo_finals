import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, apiUtils } from '../services/api';

// Create Auth Context
const AuthContext = createContext();

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is authenticated on app load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = apiUtils.getAuthToken();
        if (token) {
          // Verify token by getting current user
          const userData = await authAPI.getCurrentUser();
          setUser(userData);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        // Clear invalid token
        apiUtils.logout();
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Login function
  const login = async (credentials) => {
    try {
      setError(null);
      setLoading(true);
      
      const response = await authAPI.login(credentials);
      
      // Store token and user data
      apiUtils.setAuthToken(response.access_token);
      localStorage.setItem('userRole', response.user.role);
      localStorage.setItem('userEmail', response.user.email);
      localStorage.setItem('userFullName', response.user.full_name);
      
      setUser(response.user);
      
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Signup function
  const signup = async (userData) => {
    try {
      setError(null);
      setLoading(true);
      
      const response = await authAPI.signup(userData);
      
      // Store user data for OTP verification
      localStorage.setItem('userEmail', userData.email);
      localStorage.setItem('userFullName', userData.full_name);
      localStorage.setItem('userRole', userData.role);
      
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP function
  const verifyOTP = async (email, otp) => {
    try {
      setError(null);
      setLoading(true);
      
      const response = await authAPI.verifyOTP(email, otp);
      
      // Store token and user data after successful verification
      apiUtils.setAuthToken(response.access_token);
      setUser(response.user);
      
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP function
  const resendOTP = async (email) => {
    try {
      setError(null);
      const response = await authAPI.resendOTP(email);
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  };

  // Logout function
  const logout = () => {
    apiUtils.logout();
    setUser(null);
    setError(null);
  };

  // Update user profile
  const updateProfile = async (userData) => {
    try {
      setError(null);
      setLoading(true);
      
      const updatedUser = await authAPI.updateProfile(userData);
      setUser(updatedUser);
      
      // Update localStorage if name changed
      if (userData.full_name) {
        localStorage.setItem('userFullName', userData.full_name);
      }
      
      return updatedUser;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Check if user has specific role
  const hasRole = (role) => {
    return user && user.role === role;
  };

  // Check if user is admin
  const isAdmin = () => hasRole('admin');

  // Check if user is facility owner
  const isFacilityOwner = () => hasRole('facility_owner');

  // Check if user is regular user
  const isUser = () => hasRole('user');

  // Google OAuth login function
  const loginWithGoogle = async (code, state, role = 'user') => {
    try {
      setError(null);
      setLoading(true);
      
      const response = await authAPI.googleOAuthCallback(code, state, role);
      
      // Store token and user data
      apiUtils.setAuthToken(response.access_token);
      localStorage.setItem('userRole', response.user.role);
      localStorage.setItem('userEmail', response.user.email);
      localStorage.setItem('userFullName', response.user.full_name);
      
      setUser(response.user);
      
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Context value
  const value = {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    login,
    signup,
    verifyOTP,
    resendOTP,
    logout,
    updateProfile,
    loginWithGoogle,
    hasRole,
    isAdmin,
    isFacilityOwner,
    isUser,
    clearError: () => setError(null),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
