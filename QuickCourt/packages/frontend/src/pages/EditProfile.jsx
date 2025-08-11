import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const EditProfile = () => {
  const { isDark } = useTheme();

  return (
    <div className={`page ${isDark ? 'dark' : 'light'}`}>
      <div className="page-wrapper">
        <div className="layout-content-container">
          <h1>Edit Profile</h1>
          <p>Update your profile information...</p>
          <div className="card">
            <p>This page will contain forms to edit user profile information.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
