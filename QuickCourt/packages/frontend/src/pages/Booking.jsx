import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Booking = () => {
  const { isDark } = useTheme();

  return (
    <div className={`page ${isDark ? 'dark' : 'light'}`}>
      <div className="page-wrapper">
        <div className="layout-content-container">
          <h1>Book a Court</h1>
          <p>Select your preferred court and time...</p>
          <div className="card">
            <p>This page will contain the court booking interface with calendar, time slots, and payment.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
