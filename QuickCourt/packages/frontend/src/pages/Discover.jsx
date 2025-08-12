import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Discover = () => {
  const { isDark } = useTheme();

  return (
    <div className={`page ${isDark ? 'dark' : 'light'}`}>
      <div className="page-wrapper">
        <div className="layout-content-container">
          <h1>Discover Courts</h1>
          <p>Find the perfect court for your sport...</p>
          <div className="card">
            <p>This page will show featured venues, popular sports, and help users discover new courts.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Discover;
