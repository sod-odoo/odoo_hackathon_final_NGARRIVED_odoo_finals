import React, { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useTheme } from '../../contexts/ThemeContext';

const AdminProfile = () => {
  const { isDark } = useTheme();
  const [formData, setFormData] = useState({
    fullName: 'Sophia Carter',
    email: 'sophia.carter@email.com',
    role: 'Admin',
    phone: '(555) 123-4567',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoChange = () => {
    // Implement photo change functionality
    console.log('Changing photo...');
  };

  const handlePasswordChange = () => {
    // Implement password change functionality
    console.log('Changing password...');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Implement form submission
    console.log('Updating information:', formData);
  };

  const inputClasses = `form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg 
    ${isDark 
      ? 'text-white border-[#3d5c57] bg-[#1f2e2c] focus:border-[#3d5c57] placeholder-[#9dbeb9]' 
      : 'text-[#101817] border-[#d4e2e0] bg-white focus:border-[#67ccbd] placeholder-[#5c8a83]'
    } focus:outline-0 focus:ring-0 h-14 p-[15px] text-base font-normal leading-normal`;

  const buttonClasses = {
    primary: `flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 
      ${isDark ? 'bg-[#67ccbd] text-[#141f1d]' : 'bg-[#67ccbd] text-white'} 
      text-sm font-bold leading-normal tracking-[0.015em]`,
    secondary: `flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 
      ${isDark ? 'bg-[#2b403d] text-white' : 'bg-[#eaf1f0] text-[#101817]'} 
      text-sm font-bold leading-normal tracking-[0.015em]`
  };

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

        <div className="flex p-4">
          <div className="flex w-full flex-col gap-4 items-center">
            <div className="flex gap-4 flex-col items-center">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32"
                style={{ backgroundImage: 'url("/path/to/admin-avatar.jpg")' }}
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

          <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
            <label className="flex flex-col min-w-40 flex-1">
              <span className={`text-base font-medium leading-normal pb-2 ${
                isDark ? 'text-white' : 'text-[#101817]'
              }`}>
                Password
              </span>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={inputClasses}
                placeholder="••••••••"
                disabled
              />
            </label>
          </div>

          <div className="flex px-4 py-3 justify-start">
            <button
              type="button"
              onClick={handlePasswordChange}
              className={buttonClasses.secondary}
            >
              Change Password
            </button>
          </div>

          <div className="flex px-4 py-3 justify-start">
            <button
              type="submit"
              className={buttonClasses.primary}
            >
              Update Information
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AdminProfile;
