import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { CheckCircle, XCircle, Loader } from 'lucide-react';
import toast from 'react-hot-toast';

const GoogleAuthCallback = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('processing'); // processing, success, error
  const [message, setMessage] = useState('Processing Google authentication...');
  
  const { loginWithToken } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (token) {
      // Process the token from Google OAuth
      handleGoogleToken(token);
    } else {
      setStatus('error');
      setMessage('No authentication token received from Google');
    }
  }, [searchParams]);

  const handleGoogleToken = async (token) => {
    try {
      // Store the token in localStorage
      localStorage.setItem('token', token);
      
      // Decode the token to get user info (basic implementation)
      const tokenData = JSON.parse(atob(token.split('.')[1]));
      
      // Update auth context
      if (loginWithToken) {
        await loginWithToken(token);
      }
      
      setStatus('success');
      setMessage('Google authentication successful! Redirecting...');
      
      toast.success('Successfully signed in with Google!');
      
      // Redirect to home page after a short delay
      setTimeout(() => {
        navigate('/home');
      }, 1500);
      
    } catch (error) {
      console.error('Error processing Google token:', error);
      setStatus('error');
      setMessage('Failed to process Google authentication. Please try again.');
      
      toast.error('Google authentication failed');
      
      // Redirect to login page after error
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'processing':
        return <Loader className="w-12 h-12 text-primary-500 animate-spin" />;
      case 'success':
        return <CheckCircle className="w-12 h-12 text-green-500" />;
      case 'error':
        return <XCircle className="w-12 h-12 text-red-500" />;
      default:
        return <Loader className="w-12 h-12 text-primary-500 animate-spin" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'processing':
        return 'text-primary-500';
      case 'success':
        return 'text-green-500';
      case 'error':
        return 'text-red-500';
      default:
        return 'text-primary-500';
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700' 
        : 'bg-gradient-to-br from-primary-50 via-white to-accent-50'
    }`}>
      <div className="w-full max-w-md px-6">
        <div className={`p-8 rounded-3xl shadow-2xl glass ${
          isDark ? 'border border-dark-600' : 'border border-gray-200'
        }`}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">Q</span>
            </div>
            <h1 className="text-2xl font-bold mb-2">Google Authentication</h1>
          </div>

          {/* Status */}
          <div className="text-center space-y-4">
            {getStatusIcon()}
            
            <div className={`text-lg font-medium ${getStatusColor()}`}>
              {message}
            </div>
            
            {status === 'processing' && (
              <div className="text-sm text-gray-500">
                Please wait while we complete your authentication...
              </div>
            )}
            
            {status === 'error' && (
              <button
                onClick={() => navigate('/login')}
                className="mt-4 px-6 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                Back to Login
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleAuthCallback;
