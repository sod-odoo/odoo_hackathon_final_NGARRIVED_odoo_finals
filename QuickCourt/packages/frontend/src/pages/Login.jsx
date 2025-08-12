import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import './Auth.css';

const Login = () => {
  const { isDark } = useTheme();
  const { login, isLoggedIn, userRole } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'customer' // Add default role
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState('');
  const [errors, setErrors] = useState({});
  const [pendingRedirect, setPendingRedirect] = useState(null);

  // Define the roles array
  const roles = [
    { id: 'user', label: 'Customer' },
    { id: 'facility_owner', label: 'Facility Owner' },
    { id: 'admin', label: 'Admin' }
  ];

  // Handle redirect after login state is updated
  useEffect(() => {
    if (pendingRedirect && isLoggedIn && userRole) {
      console.log('Login useEffect - authentication ready, navigating to:', pendingRedirect);
      navigate(pendingRedirect);
      setPendingRedirect(null);
    }
  }, [pendingRedirect, isLoggedIn, userRole, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear errors when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Clear previous errors
    setErrors({});
    
    // Validate required fields
    if (!formData.email || !formData.password) {
      setErrors({ general: 'Email and password are required' });
      return;
    }
    
    setIsLoading(true);
    setDemoLoading(''); // Reset demo loading state
    
    try {
      const response = await fetch('http://localhost:5000/api/v1/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        console.log('Login successful, user data:', data.user);
        
        // Store tokens and user data
        localStorage.setItem('accessToken', data.access_token);
        localStorage.setItem('refreshToken', data.refresh_token);
        localStorage.setItem('userData', JSON.stringify(data.user));
        
        // Debug: Check localStorage values
        console.log('localStorage after setting:', {
          accessToken: localStorage.getItem('accessToken'),
          userRole: localStorage.getItem('userRole'),
          userEmail: localStorage.getItem('userEmail')
        });
        
        // Use authentication context to login
        login(data.user.role, data.user.email, data.user.full_name, data.access_token);
        
        // Set pending redirect based on user role
        switch (data.user.role) {
          case 'facility_owner':
            console.log('Setting pending redirect to facility dashboard');
            setPendingRedirect('/facility/dashboard');
            break;
          case 'admin':
            console.log('Setting pending redirect to admin dashboard');
            setPendingRedirect('/admin/dashboard');
            break;
          default:
            console.log('Setting pending redirect to customer dashboard');
            setPendingRedirect('/dashboard');
        }
        
        // Fallback navigation after a short delay in case useEffect doesn't trigger
        setTimeout(() => {
          if (pendingRedirect) {
            console.log('Fallback navigation to:', pendingRedirect);
            navigate(pendingRedirect);
          }
        }, 500);
      } else {
        setErrors({ general: data.error || 'Login failed' });
      }
    } catch (error) {
      setErrors({ general: 'Network error. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const EyeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
      <path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" />
    </svg>
  );

  return (
    <div className={`auth-page ${isDark ? 'dark' : 'light'}`}>
      <div className="auth-container">
        <div className="auth-content">
          <div className="auth-header">
            <h1>Welcome back to QuickCourt</h1>
            <p>Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">I am a</label>
              <div className="role-selector">
                {roles.map(role => (
                  <button
                    key={role.id}
                    type="button"
                    className={`role-btn ${formData.role === role.id ? 'active' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, role: role.id }))}
                  >
                    {role.id === 'user' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    )}
                    {role.id === 'facility_owner' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/>
                      </svg>
                    )}
                    {role.id === 'admin' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
                      </svg>
                    )}
                    {role.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                className="form-input"
                required
              />
              {errors.email && <p className="error-message">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <div className="password-input-container">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  className="form-input password-input"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  <EyeIcon />
                </button>
              </div>
              {errors.password && <p className="error-message">{errors.password}</p>}
            </div>

            <div className="form-options">
              <label className="checkbox-container">
                <input type="checkbox" className="checkbox" />
                <span className="checkmark"></span>
                Remember me
              </label>
              <Link to="/forgot-password" className="forgot-link">
                Forgot password?
              </Link>
            </div>

            <button 
              type="submit" 
              className={`btn btn-primary auth-submit ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <div className="social-login">
            <button className="btn btn-social">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
          </div>

                     <div className="auth-footer">
             <p>
               Don't have an account?{' '}
               <Link to="/signup" className="auth-link">
                 Sign up here
               </Link>
             </p>
           </div>

           {/* Demo Credentials Section */}
           <div className="demo-credentials">
             <h3 className="demo-title">Demo Credentials</h3>
             <p className="demo-subtitle">Click any button below to automatically sign in with demo credentials</p>
             <div className="demo-accounts">
               <div className="demo-account">
                 <h4>👤 Customer Account</h4>
                 <div className="demo-details">
                   <p><strong>Email:</strong> john@example.com</p>
                   <p><strong>Password:</strong> password123</p>
                   <p><strong>Role:</strong> <span className="role-badge customer">Customer</span></p>
                 </div>
                 <button 
                   type="button" 
                   className={`demo-btn ${demoLoading === 'customer' ? 'loading' : ''}`}
                   disabled={demoLoading !== ''}
                   onClick={() => {
                     setDemoLoading('customer');
                     setFormData({
                       email: 'john@example.com',
                       password: 'password123',
                       role: 'user'
                     });
                     // Auto-submit after a brief delay to ensure state is updated
                     setTimeout(() => {
                       handleSubmit(new Event('submit'));
                     }, 100);
                   }}
                 >
                   {demoLoading === 'customer' ? 'Signing In...' : 'Sign In as Customer'}
                 </button>
               </div>
               
               <div className="demo-account">
                 <h4>🏢 Facility Owner Account</h4>
                 <div className="demo-details">
                   <p><strong>Email:</strong> mike@example.com</p>
                   <p><strong>Password:</strong> password123</p>
                   <p><strong>Role:</strong> <span className="role-badge facility">Facility Owner</span></p>
                 </div>
                 <button 
                   type="button" 
                   className={`demo-btn ${demoLoading === 'facility' ? 'loading' : ''}`}
                   disabled={demoLoading !== ''}
                   onClick={() => {
                     setDemoLoading('facility');
                     setFormData({
                       email: 'mike@example.com',
                       password: 'password123',
                       role: 'owner'
                     });
                     // Auto-submit after a brief delay to ensure state is updated
                     setTimeout(() => {
                       handleSubmit(new Event('submit'));
                     }, 100);
                   }}
                 >
                   {demoLoading === 'facility' ? 'Signing In...' : 'Sign In as Facility Owner'}
                 </button>
               </div>
               
               <div className="demo-account">
                 <h4>🛡️ Admin Account</h4>
                 <div className="demo-details">
                   <p><strong>Email:</strong> admin@quickcourt.com</p>
                   <p><strong>Password:</strong> admin123</p>
                   <p><strong>Role:</strong> <span className="role-badge admin">Admin</span></p>
                 </div>
                 <button 
                   type="button" 
                   className={`demo-btn ${demoLoading === 'admin' ? 'loading' : ''}`}
                   disabled={demoLoading !== ''}
                   onClick={() => {
                     setDemoLoading('admin');
                     setFormData({
                       email: 'admin@quickcourt.com',
                       password: 'admin123',
                       role: 'admin'
                     });
                     // Auto-submit after a brief delay to ensure state is updated
                     setTimeout(() => {
                       handleSubmit(new Event('submit'));
                     }, 100);
                   }}
                 >
                   {demoLoading === 'admin' ? 'Signing In...' : 'Sign In as Admin'}
                 </button>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
