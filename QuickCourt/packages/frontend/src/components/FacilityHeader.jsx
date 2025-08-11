import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import './FacilityHeader.css';

const FacilityHeader = () => {
  const { isDark } = useTheme();
  const location = useLocation();

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  const navigationLinks = [
    { path: '/facility/dashboard', label: 'Dashboard' },
    { path: '/facility/bookings', label: 'Bookings' },
    { path: '/facility/management', label: 'Courts' },
    { path: '/facility/analytics', label: 'Analytics' },
    { path: '/facility/profile', label: 'Profile' }
  ];

  return (
    <header className={`facility-header ${isDark ? 'dark' : 'light'}`}>
      <div className="header-container">
        {/* Logo */}
        <div className="header-brand">
          <div className="logo-icon">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <h2 className="brand-title">QuickCourt</h2>
        </div>

        {/* Navigation */}
        <div className="header-navigation">
          <nav className="nav-links">
            {navigationLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${isActiveLink(link.path) ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* User Actions */}
          <div className="header-actions">
            {/* Notifications */}
            <button className="notification-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" fill="currentColor" viewBox="0 0 256 256">
                <path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" />
              </svg>
            </button>

            {/* Profile Avatar */}
            <div className="profile-avatar">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1eD3eD46ui3rILX37CuwpJGAi1A3ggp0PlTB8yf5gbY0zbdDRgPSR2MLgAYFgaHJ6xyVkEbmYD_wY0JoL3xoZgOYNUT5I7nQldDvu4C9yXv1EP2mrldK5M9KuOT0jmOejfu0A4RCO17pDt786-NuNjlj-TYruFnmPeSmK53moCKq8s4AYHYcVs5xhgKdddrx0C4yXnMCmOsV-QU-kYnGlZS_72A6U7room4NJnyZUuZBF448OgW6Xh__xGFlRsq-OIhhzgq6EkP4"
                alt="Profile"
                className="avatar-image"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default FacilityHeader;
