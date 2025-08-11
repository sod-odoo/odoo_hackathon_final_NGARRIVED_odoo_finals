import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Profile = () => {
  const { isDark } = useTheme();

  return (
    <div className={`page ${isDark ? 'dark' : 'light'}`}>
      <div className="page-wrapper">
        <div className="layout-content-container">
          <h1>Profile</h1>
          <p>View and manage your profile information...</p>
          <div className="card">
            <p>This page will show user profile with bookings, preferences, and account settings.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
