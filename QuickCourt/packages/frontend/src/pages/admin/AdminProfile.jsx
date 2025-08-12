import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useTheme } from '../../contexts/ThemeContext';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

const AdminProfile = () => {
  const { isDark } = useTheme();
  const { adminUser, updateProfile, changePassword } = useAdminAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    role: '',
    phone: ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  // Initialize form data when adminUser is available
  useEffect(() => {
    if (adminUser) {
      setFormData({
        fullName: adminUser.full_name || '',
        email: adminUser.email || '',
        role: adminUser.role || '',
        phone: adminUser.phone || ''
      });
    }
  }, [adminUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoChange = () => {
    // Implement photo change functionality
    console.log('Changing photo...');
    setMessage({ type: 'info', text: 'Photo change functionality coming soon!' });
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match!' });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'New password must be at least 6 characters long!' });
      return;
    }

    try {
      setLoading(true);
      await changePassword(passwordData.currentPassword, passwordData.newPassword);
      setMessage({ type: 'success', text: 'Password changed successfully!' });
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setShowPasswordForm(false);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      await updateProfile({
        full_name: formData.fullName,
        phone: formData.phone
      });
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = `form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg 
    ${isDark 
      ? 'text-white border-[#3d5c57] bg-[#1f2e2c] focus:border-[#3d5c57] placeholder-[#9dbeb9]' 
      : 'text-[#101817] border-[#d4e2e0] bg-white focus:border-[#67ccbd] placeholder-[#5c8a83]'
    } focus:outline-0 focus:ring-0 h-14 p-[15px] text-base font-normal leading-normal`;

  const buttonClasses = {
    primary: `flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 
      ${isDark ? 'bg-[#67ccbd] text-[#141f1d]' : 'bg-[#67ccbd] text-white'} 
      text-sm font-bold leading-normal tracking-[0.015em] ${
        loading ? 'opacity-50 cursor-not-allowed' : ''
      }`,
    secondary: `flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 
      ${isDark ? 'bg-[#2b403d] text-white' : 'bg-[#eaf1f0] text-[#101817]'} 
      text-sm font-bold leading-normal tracking-[0.015em] ${
        loading ? 'opacity-50 cursor-not-allowed' : ''
      }`
  };

  if (!adminUser) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <AdminLayout>
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <div className="flex min-w-72 flex-col gap-3">
            <h1 className={`text-[32px] font-bold leading-tight ${isDark ? 'text-white' : 'text-[#101817]'}`}>
              Admin Profile
            </h1>
            <p className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>
              Manage your personal information and settings
            </p>
          </div>
        </div>

        {/* Message Display */}
        {message.text && (
          <div className={`mx-4 mb-4 p-4 rounded-lg ${
            message.type === 'success'
              ? isDark ? 'bg-green-900 border border-green-700' : 'bg-green-50 border border-green-200'
              : message.type === 'error'
              ? isDark ? 'bg-red-900 border border-red-700' : 'bg-red-50 border border-red-200'
              : isDark ? 'bg-blue-900 border border-blue-700' : 'bg-blue-50 border border-blue-200'
          }`}>
            <p className={`text-sm ${
              message.type === 'success'
                ? isDark ? 'text-green-200' : 'text-green-800'
                : message.type === 'error'
                ? isDark ? 'text-red-200' : 'text-red-800'
                : isDark ? 'text-blue-200' : 'text-blue-800'
            }`}>
              {message.text}
            </p>
          </div>
        )}

        <div className="flex p-4">
          <div className="flex w-full flex-col gap-4 items-center">
            <div className="flex gap-4 flex-col items-center">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32"
                style={{ 
                  backgroundImage: adminUser.avatar_url 
                    ? `url(${adminUser.avatar_url})` 
                    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}
              />
              <div className="flex flex-col items-center justify-center">
                <p className={`text-[22px] font-bold leading-tight tracking-[-0.015em] text-center ${
                  isDark ? 'text-white' : 'text-[#101817]'
                }`}>
                  {formData.fullName}
                </p>
                <p className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>
                  {formData.role}
                </p>
              </div>
            </div>
            <button
              onClick={handlePhotoChange}
              className={`${buttonClasses.secondary} w-full max-w-[480px] @[480px]:w-auto`}
            >
              Edit Photo
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
            <label className="flex flex-col min-w-40 flex-1">
              <span className={`text-base font-medium leading-normal pb-2 ${
                isDark ? 'text-white' : 'text-[#101817]'
              }`}>
                Full Name
              </span>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                className={inputClasses}
                required
              />
            </label>
          </div>

          <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
            <label className="flex flex-col min-w-40 flex-1">
              <span className={`text-base font-medium leading-normal pb-2 ${
                isDark ? 'text-white' : 'text-[#101817]'
              }`}>
                Email Address
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={inputClasses}
                required
                disabled
              />
            </label>
          </div>

          <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
            <label className="flex flex-col min-w-40 flex-1">
              <span className={`text-base font-medium leading-normal pb-2 ${
                isDark ? 'text-white' : 'text-[#101817]'
              }`}>
                Role
              </span>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className={inputClasses}
                disabled
              />
            </label>
          </div>

          <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
            <label className="flex flex-col min-w-40 flex-1">
              <span className={`text-base font-medium leading-normal pb-2 ${
                isDark ? 'text-white' : 'text-[#101817]'
              }`}>
                Contact Number
              </span>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={inputClasses}
                required
              />
            </label>
          </div>

          <div className="flex px-4 py-3 justify-start">
            <button
              type="submit"
              disabled={loading}
              className={buttonClasses.primary}
            >
              {loading ? 'Updating...' : 'Update Information'}
            </button>
          </div>
        </form>

        {/* Password Change Section */}
        <div className="px-4 py-3">
          <button
            type="button"
            onClick={() => setShowPasswordForm(!showPasswordForm)}
            className={buttonClasses.secondary}
          >
            {showPasswordForm ? 'Cancel Password Change' : 'Change Password'}
          </button>
        </div>

        {showPasswordForm && (
          <form onSubmit={handlePasswordSubmit} className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <span className={`text-base font-medium leading-normal pb-2 ${
                  isDark ? 'text-white' : 'text-[#101817]'
                }`}>
                  Current Password
                </span>
                <input
                  type="password"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  className={inputClasses}
                  placeholder="••••••••"
                  required
                />
              </label>
            </div>

            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <span className={`text-base font-medium leading-normal pb-2 ${
                  isDark ? 'text-white' : 'text-[#101817]'
                }`}>
                  New Password
                </span>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  className={inputClasses}
                  placeholder="••••••••"
                  required
                />
              </label>
            </div>

            <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <span className={`text-base font-medium leading-normal pb-2 ${
                  isDark ? 'text-white' : 'text-[#101817]'
                }`}>
                  Confirm New Password
                </span>
                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  className={inputClasses}
                  placeholder="••••••••"
                  required
                />
              </label>
            </div>

            <div className="flex px-4 py-3 justify-start">
              <button
                type="submit"
                disabled={loading}
                className={buttonClasses.primary}
              >
                {loading ? 'Changing Password...' : 'Change Password'}
              </button>
            </div>
          </form>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminProfile;
