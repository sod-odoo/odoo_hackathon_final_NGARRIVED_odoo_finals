import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Eye, EyeOff, Mail, Lock, User, ArrowLeft, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import anime from 'animejs';

const Register = () => {
  const [step, setStep] = useState(1); // 1: registration, 2: OTP verification
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm_password: '',
    role: 'user'
  });
  const [otp, setOtp] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { register, verifyOTP } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const formRef = useRef(null);

  useEffect(() => {
    if (formRef.current) {
      anime({
        targets: formRef.current,
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        easing: 'easeOutExpo'
      });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirm_password) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);

    try {
      const result = await register(formData);
      
      if (result.success) {
        toast.success(result.message);
        setStep(2);
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPVerification = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await verifyOTP(formData.email, otp);
      
      if (result.success) {
        toast.success(result.message);
        navigate('/login');
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const resendOTP = async () => {
    setIsLoading(true);
    try {
      const result = await register(formData);
      if (result.success) {
        toast.success('OTP resent successfully');
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error('Failed to resend OTP');
    } finally {
      setIsLoading(false);
    }
  };

  // Google OAuth handler
  const handleGoogleSignup = async () => {
    try {
      // Get Google OAuth URL from backend
      const response = await fetch('http://localhost:5000/api/auth/google/url');
      const data = await response.json();
      
      if (data.auth_url) {
        // Redirect to Google OAuth
        window.location.href = data.auth_url;
      } else {
        toast.error('Failed to get Google OAuth URL');
      }
    } catch (error) {
      console.error('Google OAuth error:', error);
      toast.error('Google OAuth is not available. Please use email/password registration.');
    }
  };

  if (step === 2) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        isDark 
          ? 'bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700' 
          : 'bg-gradient-to-br from-primary-50 via-white to-accent-50'
      }`}>
        <div className="w-full max-w-md px-6">
          {/* Back Button */}
          <button
            onClick={() => setStep(1)}
            className={`inline-flex items-center space-x-2 mb-8 transition-colors ${
              isDark ? 'text-white hover:text-primary-300' : 'text-dark-700 hover:text-primary-600'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Registration</span>
          </button>

          {/* OTP Verification Card */}
          <div
            ref={formRef}
            className={`p-8 rounded-3xl shadow-2xl glass ${
              isDark ? 'border border-dark-600' : 'border border-gray-200'
            }`}
          >
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold mb-2">Verify Your Email</h1>
              <p className={`opacity-70 ${isDark ? 'text-white' : 'text-dark-700'}`}>
                We've sent a verification code to <br />
                <span className="font-semibold">{formData.email}</span>
              </p>
            </div>

            {/* OTP Form */}
            <form onSubmit={handleOTPVerification} className="space-y-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  isDark ? 'text-white' : 'text-dark-700'
                }`}>
                  Enter OTP Code
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                  maxLength={6}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 text-center text-2xl font-mono tracking-widest ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white placeholder-dark-400 focus:border-primary-500'
                      : 'bg-white border-gray-300 text-dark-900 placeholder-gray-400 focus:border-primary-500'
                  }`}
                  placeholder="000000"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || otp.length !== 6}
                className="w-full bg-primary-500 hover:bg-primary-600 disabled:bg-primary-400 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                {isLoading ? 'Verifying...' : 'Verify OTP'}
              </button>
            </form>

            {/* Resend OTP */}
            <div className="text-center mt-6">
              <p className={`text-sm ${isDark ? 'text-dark-400' : 'text-gray-500'}`}>
                Didn't receive the code?{' '}
                <button
                  onClick={resendOTP}
                  disabled={isLoading}
                  className="text-primary-500 hover:text-primary-600 font-semibold transition-colors disabled:opacity-50"
                >
                  Resend
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700' 
        : 'bg-gradient-to-br from-primary-50 via-white to-accent-50'
    }`}>
      <div className="w-full max-w-md px-6">
        {/* Back Button */}
        <Link
          to="/"
          className={`inline-flex items-center space-x-2 mb-8 transition-colors ${
            isDark ? 'text-white hover:text-primary-300' : 'text-dark-700 hover:text-primary-600'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        {/* Registration Form Card */}
        <div
          ref={formRef}
          className={`p-8 rounded-3xl shadow-2xl glass ${
            isDark ? 'border border-dark-600' : 'border border-gray-200'
          }`}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">Q</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Create Account</h1>
            <p className={`opacity-70 ${isDark ? 'text-white' : 'text-dark-700'}`}>
              Join QuickCourt and start booking sports courts
            </p>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name Field */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-white' : 'text-dark-700'
              }`}>
                Full Name
              </label>
              <div className="relative">
                <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ${
                  isDark ? 'text-dark-400' : 'text-gray-400'
                }`}>
                  <User className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white placeholder-dark-400 focus:border-primary-500'
                      : 'bg-white border-gray-300 text-dark-900 placeholder-gray-400 focus:border-primary-500'
                  }`}
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-white' : 'text-dark-700'
              }`}>
                Email Address
              </label>
              <div className="relative">
                <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ${
                  isDark ? 'text-dark-400' : 'text-gray-400'
                }`}>
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white placeholder-dark-400 focus:border-primary-500'
                      : 'bg-white border-gray-300 text-dark-900 placeholder-gray-400 focus:border-primary-500'
                  }`}
                  placeholder="Enter your email"
                />
              </div>
            </div>

            {/* Role Selection */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-white' : 'text-dark-700'
              }`}>
                Account Type
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  isDark
                    ? 'bg-dark-700 border-dark-600 text-white focus:border-primary-500'
                    : 'bg-white border-gray-300 text-dark-900 focus:border-primary-500'
                }`}
              >
                <option value="user">Sports Enthusiast</option>
                <option value="facility_owner">Facility Owner</option>
              </select>
            </div>

            {/* Password Field */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-white' : 'text-dark-700'
              }`}>
                Password
              </label>
              <div className="relative">
                <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ${
                  isDark ? 'text-dark-400' : 'text-gray-400'
                }`}>
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className={`w-full pl-10 pr-12 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white placeholder-dark-400 focus:border-primary-500'
                      : 'bg-white border-gray-300 text-dark-900 placeholder-gray-400 focus:border-primary-500'
                  }`}
                  placeholder="Create a password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute inset-y-0 right-0 pr-3 flex items-center ${
                    isDark ? 'text-dark-400 hover:text-white' : 'text-gray-400 hover:text-dark-700'
                  }`}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-white' : 'text-dark-700'
              }`}>
                Confirm Password
              </label>
              <div className="relative">
                <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ${
                  isDark ? 'text-dark-400' : 'text-gray-400'
                }`}>
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirm_password"
                  value={formData.confirm_password}
                  onChange={handleChange}
                  required
                  className={`w-full pl-10 pr-12 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white placeholder-dark-400 focus:border-primary-500'
                      : 'bg-white border-gray-300 text-dark-900 placeholder-gray-400 focus:border-primary-500'
                  }`}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className={`absolute inset-y-0 right-0 pr-3 flex items-center ${
                    isDark ? 'text-dark-400 hover:text-white' : 'text-gray-400 hover:text-dark-700'
                  }`}
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start">
              <input
                type="checkbox"
                required
                className="w-4 h-4 text-primary-500 bg-gray-100 border-gray-300 rounded focus:ring-primary-500 focus:ring-2 mt-1"
              />
              <label className={`ml-2 text-sm ${
                isDark ? 'text-white' : 'text-dark-700'
              }`}>
                I agree to the{' '}
                <a href="#" className="text-primary-500 hover:text-primary-600">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-primary-500 hover:text-primary-600">
                  Privacy Policy
                </a>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary-500 hover:bg-primary-600 disabled:bg-primary-400 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6">
            <div className="relative">
              <div className={`absolute inset-0 flex items-center ${
                isDark ? 'border-dark-600' : 'border-gray-300'
              }`}>
                <div className="w-full border-t"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className={`px-2 ${
                  isDark ? 'bg-dark-800 text-dark-400' : 'bg-white text-gray-500'
                }`}>
                  Or continue with
                </span>
              </div>
            </div>
          </div>

          {/* Social Signup Buttons */}
          <div className="space-y-3">
            <button 
              onClick={handleGoogleSignup}
              className="w-full flex items-center justify-center space-x-3 py-3 px-4 border-2 rounded-xl transition-colors hover:bg-gray-50 dark:hover:bg-dark-700 dark:border-dark-600"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className={isDark ? 'text-white' : 'text-dark-700'}>
                Continue with Google
              </span>
            </button>
          </div>

          {/* Sign In Link */}
          <div className="text-center mt-8">
            <p className={`${isDark ? 'text-white' : 'text-dark-700'}`}>
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-primary-500 hover:text-primary-600 font-semibold transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
