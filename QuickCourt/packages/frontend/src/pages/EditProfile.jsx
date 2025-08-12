import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import userService from '../services/userService';
import './EditProfile.css';

const EditProfile = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { isLoggedIn, userRole, userEmail, userFullName, logout } = useAuth();
  
  // State management
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  // Password visibility
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Password validation
  const [passwordErrors, setPasswordErrors] = useState({});
  
  // Check authentication on mount
  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    
    if (userRole !== 'user') {
      navigate('/');
      return;
    }
    
    loadUserProfile();
  }, [isLoggedIn, userRole, navigate]);
  
  // Load user profile data
  const loadUserProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const profileData = await userService.getUserProfile();
      
      setFormData(prev => ({
        ...prev,
        fullName: profileData.full_name || userFullName || '',
        email: profileData.email || userEmail || ''
      }));
      
    } catch (err) {
      console.error('Error loading user profile:', err);
      setError('Failed to load profile data. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear password errors when user types
    if (name.includes('Password')) {
      setPasswordErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  

  
  // Validate form
  const validateForm = () => {
    const errors = {};
    
    // Required fields
    if (!formData.fullName.trim()) {
      errors.fullName = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    // Password validation (only if changing password)
    if (formData.oldPassword || formData.newPassword || formData.confirmPassword) {
      if (!formData.oldPassword) {
        errors.oldPassword = 'Current password is required to change password';
      }
      
      if (!formData.newPassword) {
        errors.newPassword = 'New password is required';
      }
      
      if (!formData.confirmPassword) {
        errors.confirmPassword = 'Please confirm your new password';
      } else if (formData.newPassword !== formData.confirmPassword) {
        errors.confirmPassword = 'Passwords do not match';
      }
    }
    
    return errors;
  };
  
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }
    
    try {
      setSaving(true);
      setError(null);
      
      // Prepare update data
      const updateData = {
        full_name: formData.fullName.trim()
      };
      
      // Only include email if it changed
      if (formData.email !== userEmail) {
        updateData.email = formData.email.trim();
      }
      
      // Only include password if changing
      if (formData.oldPassword && formData.newPassword) {
        updateData.old_password = formData.oldPassword;
        updateData.new_password = formData.newPassword;
      }
      
      // Update profile
      await userService.updateUserProfile(updateData);
      
      setSuccess(true);
      
      // Clear password fields
      setFormData(prev => ({
        ...prev,
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      }));
      
      // Redirect after a short delay
      setTimeout(() => {
        navigate('/profile');
      }, 2000);
      
    } catch (err) {
      console.error('Error updating profile:', err);
      setError('Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };
  
  // Handle form reset
  const handleReset = () => {
    setFormData({
      fullName: userFullName || '',
      email: userEmail || '',
      oldPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setPasswordErrors({});
    setError(null);
    setSuccess(false);
  };
  
  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  
  // Render loading state
  if (loading) {
    return (
      <div className={`edit-profile-page ${isDark ? 'dark' : 'light'}`}>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className={`edit-profile-page ${isDark ? 'dark' : 'light'}`}>
      <div className="page-wrapper">
        {/* Header */}
        <div className="page-header">
          <div className="header-content">
            <Link to="/profile" className="back-button">
              <span className="back-icon">←</span>
              Back to Profile
            </Link>
            <h1>Edit Profile</h1>
            <p>Update your personal information and password</p>
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div className="success-message">
            <div className="success-icon">✅</div>
            <div className="success-content">
              <h3>Profile Updated Successfully!</h3>
              <p>Your profile has been updated. Redirecting to profile page...</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="error-message">
            <div className="error-icon">⚠️</div>
            <div className="error-content">
              <h3>Something went wrong</h3>
              <p>{error}</p>
            </div>
            <button onClick={() => setError(null)} className="close-error">
              ×
            </button>
          </div>
        )}

        {/* Main Form */}
        <div className="form-container">
          <form onSubmit={handleSubmit}>
            {/* Profile Information Section */}
            <div className="form-section">
              <h2>Profile Information</h2>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={passwordErrors.fullName ? 'error' : ''}
                    placeholder="Enter your full name"
                  />
                  {passwordErrors.fullName && (
                    <span className="error-text">{passwordErrors.fullName}</span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={passwordErrors.email ? 'error' : ''}
                    placeholder="Enter your email address"
                  />
                  {passwordErrors.email && (
                    <span className="error-text">{passwordErrors.email}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Password Change Section */}
            <div className="form-section">
              <h2>Change Password</h2>
              <p className="section-description">
                Leave blank if you don't want to change your password
              </p>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="oldPassword">Current Password</label>
                  <div className="password-input-group">
                    <input
                      id="oldPassword"
                      type={showOldPassword ? "text" : "password"}
                      name="oldPassword"
                      value={formData.oldPassword}
                      onChange={handleInputChange}
                      className={passwordErrors.oldPassword ? 'error' : ''}
                      placeholder="Enter your current password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowOldPassword(!showOldPassword)}
                      className="password-toggle"
                    >
                      {showOldPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                  {passwordErrors.oldPassword && (
                    <span className="error-text">{passwordErrors.oldPassword}</span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="newPassword">New Password</label>
                  <div className="password-input-group">
                    <input
                      id="newPassword"
                      type={showNewPassword ? "text" : "password"}
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                      className={passwordErrors.newPassword ? 'error' : ''}
                      placeholder="Enter your new password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="password-toggle"
                    >
                      {showNewPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                  {passwordErrors.newPassword && (
                    <div className="error-text">
                      {passwordErrors.newPassword}
                    </div>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm New Password</label>
                  <div className="password-input-group">
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className={passwordErrors.confirmPassword ? 'error' : ''}
                      placeholder="Confirm your new password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="password-toggle"
                    >
                      {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                  {passwordErrors.confirmPassword && (
                    <span className="error-text">{passwordErrors.confirmPassword}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="form-actions">
              <button
                type="button"
                onClick={handleReset}
                className="btn btn-secondary"
                disabled={saving}
              >
                Reset
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="action-buttons">
            <Link to="/profile" className="btn btn-secondary">
              📋 View Profile
            </Link>
            <Link to="/venues" className="btn btn-secondary">
              🏟️ Browse Venues
            </Link>
            <button onClick={handleLogout} className="btn btn-danger">
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;