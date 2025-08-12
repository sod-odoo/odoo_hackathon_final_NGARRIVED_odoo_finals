import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

const AdminLogin = () => {
  const { isDark } = useTheme();
  const { login, loading, error } = useAdminAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    email: 'admin@quickcourt.com', // Pre-fill for convenience
    password: 'admin123'
  });
  const [localError, setLocalError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear local error when user starts typing
    if (localError) setLocalError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      console.log('AdminLogin: Attempting login with:', formData.email);
      setLocalError('');
      
      await login(formData.email, formData.password);
      console.log('AdminLogin: Login successful, redirecting to dashboard');
      navigate('/admin/dashboard');
    } catch (err) {
      console.error('AdminLogin: Login failed:', err);
      setLocalError(err.message || 'Login failed. Please try again.');
    }
  };

  const inputClasses = `w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
    isDark 
      ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' 
      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
  }`;

  const buttonClasses = `w-full py-3 px-4 rounded-lg font-medium transition-colors ${
    loading
      ? 'bg-gray-400 cursor-not-allowed'
      : 'bg-blue-600 hover:bg-blue-700 text-white'
  }`;

  // Show either context error or local error
  const displayError = error || localError;

  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 ${
      isDark ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className={`max-w-md w-full space-y-8 p-8 rounded-xl ${
        isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
      }`}>
        <div>
          <h2 className={`text-center text-3xl font-bold ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Admin Login
          </h2>
          <p className={`mt-2 text-center text-sm ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Sign in to access the admin dashboard
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {displayError && (
            <div className={`p-4 rounded-lg ${
              isDark ? 'bg-red-900 border border-red-700' : 'bg-red-50 border border-red-200'
            }`}>
              <p className={`text-sm ${
                isDark ? 'text-red-200' : 'text-red-800'
              }`}>
                {displayError}
              </p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className={`block text-sm font-medium ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className={`mt-1 ${inputClasses}`}
                placeholder="admin@quickcourt.com"
              />
            </div>

            <div>
              <label htmlFor="password" className={`block text-sm font-medium ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={formData.password}
                onChange={handleInputChange}
                className={`mt-1 ${inputClasses}`}
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className={buttonClasses}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>

          <div className="text-center">
            <p className={`text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Demo credentials: admin@quickcourt.com / admin123
            </p>
            <p className={`text-xs mt-1 ${
              isDark ? 'text-gray-500' : 'text-gray-500'
            }`}>
              Make sure the backend is running on port 5000
            </p>
          </div>
        </form>

        {/* Debug Information */}
        {process.env.NODE_ENV === 'development' && (
          <div className={`mt-4 p-3 rounded text-xs ${
            isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
          }`}>
            <p><strong>Debug Info:</strong></p>
            <p>Backend URL: http://localhost:5000</p>
            <p>Loading: {loading ? 'Yes' : 'No'}</p>
            <p>Error: {displayError || 'None'}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminLogin;
