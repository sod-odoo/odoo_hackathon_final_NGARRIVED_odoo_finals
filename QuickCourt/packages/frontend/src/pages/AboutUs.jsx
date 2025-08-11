import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const AboutUs = () => {
  const { isDark } = useTheme();

  return (
    <div className={`page ${isDark ? 'dark' : 'light'}`}>
      <div className="page-wrapper">
        <div className="layout-content-container">
          <h1>About Us</h1>
          <p>Learn more about QuickCourt...</p>
          <div className="card">
            <p>This page will contain information about the company and team.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
