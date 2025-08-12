import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const OwnerProfile = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();

  // Mock user data - replace with actual user data from your auth context
  const user = {
    name: 'Sophia Carter',
    contact: 'Owner',
    avatar: 'https://example.com/avatar.jpg',
    joinedYear: 2021,
    about: 'Sophia Carter is the owner of QuickCourt, a platform for booking sports facilities. She is passionate about sports and making it easier for people to find and book courts.',
    email: 'sophia.carter@email.com',
    phone: '(555) 123-4567',
    location: 'San Francisco, CA'
  };

  const handleEditProfile = () => {
    navigate('/edit-profile');
  };

  const handlePasswordChange = () => {
    navigate('/change-password');
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${
      isDark ? 'bg-[#0f1a19] text-white' : 'bg-white text-[#101817]'
    }`}>
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className={`text-3xl font-bold leading-tight tracking-[-0.015em] transition-colors duration-200 ${
                isDark ? 'text-white' : 'text-[#101817]'
              }`}>
                {user.name}
              </h1>
              <p className={`text-lg transition-colors duration-200 ${
                isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
              }`}>
                {user.contact}
              </p>
            </div>
            <button
              onClick={handleEditProfile}
              className={`px-6 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                isDark 
                  ? 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]' 
                  : 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]'
              }`}
            >
              Edit Profile
            </button>
          </div>
        </div>

        {/* About Section */}
        <div className="mb-8">
          <h2 className={`text-2xl font-bold leading-tight tracking-[-0.015em] mb-4 transition-colors duration-200 ${
            isDark ? 'text-white' : 'text-[#101817]'
          }`}>
            About
          </h2>
          <p className={`text-base font-normal leading-normal transition-colors duration-200 ${
            isDark ? 'text-white' : 'text-[#101817]'
          }`}>
            {user.about}
          </p>
        </div>

        {/* Contact Information Section */}
        <div className="mb-8">
          <h2 className={`text-2xl font-bold leading-tight tracking-[-0.015em] mb-4 transition-colors duration-200 ${
            isDark ? 'text-white' : 'text-[#101817]'
          }`}>
            Contact Information
          </h2>
          <div className="space-y-4">
            <div className={`flex items-center py-3 border-b transition-colors duration-200 ${
              isDark ? 'border-[#3d5c57]' : 'border-[#d4e2e0]'
            }`}>
              <span className={`w-24 text-sm font-medium transition-colors duration-200 ${
                isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
              }`}>Email</span>
              <span className={`text-sm transition-colors duration-200 ${
                isDark ? 'text-white' : 'text-[#101817]'
              }`}>{user.email}</span>
            </div>
            <div className={`flex items-center py-3 border-b transition-colors duration-200 ${
              isDark ? 'border-[#3d5c57]' : 'border-[#d4e2e0]'
            }`}>
              <span className={`w-24 text-sm font-medium transition-colors duration-200 ${
                isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
              }`}>Phone</span>
              <span className={`text-sm transition-colors duration-200 ${
                isDark ? 'text-white' : 'text-[#101817]'
              }`}>{user.phone}</span>
            </div>
            <div className={`flex items-center py-3 border-b transition-colors duration-200 ${
              isDark ? 'border-[#3d5c57]' : 'border-[#d4e2e0]'
            }`}>
              <span className={`w-24 text-sm font-medium transition-colors duration-200 ${
                isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
              }`}>Location</span>
              <span className={`text-sm transition-colors duration-200 ${
                isDark ? 'text-white' : 'text-[#101817]'
              }`}>{user.location}</span>
            </div>
          </div>
        </div>

        {/* Password Change Section */}
        <div className="mb-8">
          <h2 className={`text-2xl font-bold leading-tight tracking-[-0.015em] mb-4 transition-colors duration-200 ${
            isDark ? 'text-white' : 'text-[#101817]'
          }`}>
            Security
          </h2>
          <div className={`p-4 rounded-lg transition-colors duration-200 ${
            isDark ? 'bg-[#1f2e2c]' : 'bg-[#f9fbfb]'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-base font-medium leading-normal transition-colors duration-200 ${
                  isDark ? 'text-white' : 'text-[#101817]'
                }`}>Password</p>
                <p className={`text-sm transition-colors duration-200 ${
                  isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                }`}>Last changed 30 days ago</p>
              </div>
              <button
                onClick={handlePasswordChange}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  isDark 
                    ? 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]' 
                    : 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]'
                }`}
              >
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerProfile;