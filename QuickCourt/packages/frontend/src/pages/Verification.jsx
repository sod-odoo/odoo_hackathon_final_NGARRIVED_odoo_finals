import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Verification = () => {
  const { isDark } = useTheme();

  return (
    <div className={`page ${isDark ? 'dark' : 'light'}`}>
      <div className="page-wrapper">
        <div className="layout-content-container">
          <h1>Email Verification</h1>
          <p>Please verify your email address...</p>
          <div className="card">
            <p>This page will contain OTP verification interface.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Verification;
