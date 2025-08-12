import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const Verification = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 ${
      isDark ? 'bg-[#0f1a17]' : 'bg-[#f9fbfb]'
    }`}>
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className={`mx-auto flex items-center justify-center h-12 w-12 rounded-full ${
            isDark ? 'bg-green-900' : 'bg-green-100'
          }`}>
            <svg className={`h-6 w-6 ${isDark ? 'text-green-400' : 'text-green-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h2 className={`mt-6 text-3xl font-bold ${isDark ? 'text-white' : 'text-[#101817]'}`}>
            Email Verification Not Required
          </h2>
          <p className={`mt-2 text-sm ${isDark ? 'text-gray-400' : 'text-[#5c8a83]'}`}>
            Your account has been created successfully and is ready to use!
          </p>
        </div>

        {/* Message */}
        <div className={`rounded-lg border p-6 ${
          isDark ? 'border-[#3d5c57] bg-[#1f2e2c]' : 'border-[#d4e2e0] bg-[#f9fbfb]'
        }`}>
          <p className={`text-center ${isDark ? 'text-gray-300' : 'text-[#5c8a83]'}`}>
            QuickCourt no longer requires email verification. You can now log in directly with your credentials.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={() => navigate('/login')}
            className={`w-full py-3 px-4 rounded-lg font-medium transition-colors bg-[#67ccbd] text-white hover:bg-[#5c8a83]`}
          >
            Go to Login
          </button>
          
          <button
            onClick={() => navigate('/signup')}
            className={`w-full py-3 px-4 rounded-lg font-medium transition-colors border-2 ${
              isDark 
                ? 'border-[#3d5c57] text-[#9dbeb9] hover:bg-[#2b403d]' 
                : 'border-[#d4e2e0] text-[#5c8a83] hover:bg-[#eaf1f0]'
            }`}
          >
            Create Another Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Verification;