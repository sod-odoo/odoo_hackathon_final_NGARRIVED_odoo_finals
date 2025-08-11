import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import './CustomerNavbar.css';

const CustomerNavbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Check authentication status on component mount
  useEffect(() => {
    const role = localStorage.getItem('userRole');
    const email = localStorage.getItem('userEmail');
    
    if (role && email) {
      setIsLoggedIn(true);
      setUserRole(role);
      setUserEmail(email);
    } else {
      setIsLoggedIn(false);
      setUserRole('');
      setUserEmail('');
    }
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userFullName');
    setIsLoggedIn(false);
    setUserRole('');
    setUserEmail('');
    setIsMenuOpen(false);
    navigate('/');
  };

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  const navigationLinks = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/venues', label: 'Venues' },
    { path: '/discover', label: 'Discover' },
    { path: '/bookings', label: 'Bookings' }
  ];

  return (
    <header className={`customer-navbar ${isDark ? 'navbar-dark' : 'navbar-light'}`}>
      <div className="navbar-container">
        {/* Logo and Brand */}
        <Link to="/" className="navbar-brand">
          <div className="size-4">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <h2 className="brand-text">QuickCourt</h2>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-nav">
          {navigationLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${isActiveLink(link.path) ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="navbar-actions">
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                <path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.11,64.11,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32L186.34,58.34A8,8,0,0,0,192,72Zm5.66,114.34A8,8,0,0,0,192,184a8,8,0,0,0-5.66,2.34l-16,16a8,8,0,0,0,11.32,11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                <path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,188.9A88,88,0,0,1,65.81,65.81a89,89,0,0,1,23.77-9.75A80.32,80.32,0,0,0,176,136,79.85,79.85,0,0,0,198.63,88.58A89,89,0,0,1,188.9,188.9Z"/>
              </svg>
            )}
          </button>

          {/* User Menu */}
          {isLoggedIn ? (
            <div className="user-menu">
              <div className="user-info">
                <span className="user-role">{userRole === 'customer' ? 'Customer' : userRole === 'facility-owner' ? 'Facility Owner' : userRole === 'admin' ? 'Admin' : 'User'}</span>
                <span className="user-email">{userEmail}</span>
              </div>
              <Link to="/profile" className="profile-avatar">
                <div 
                  className="avatar"
                  style={{
                    backgroundImage: 'url("https://via.placeholder.com/40x40")'
                  }}
                />
              </Link>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary">
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile menu toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <div className={`hamburger ${isMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
        {navigationLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`mobile-nav-link ${isActiveLink(link.path) ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        
        {/* Mobile Theme Toggle */}
        <button 
          onClick={toggleTheme} 
          className="theme-toggle mobile-theme-toggle"
          aria-label="Toggle theme"
        >
          {isDark ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
              <path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.11,64.11,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32L186.34,58.34A8,8,0,0,0,192,72Zm5.66,114.34A8,8,0,0,0,192,184a8,8,0,0,0-5.66,2.34l-16,16a8,8,0,0,0,11.32,11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
              <path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,188.9A88,88,0,0,1,65.81,65.81a89,89,0,0,1,23.77-9.75A80.32,80.32,0,0,0,176,136,79.85,79.85,0,0,0,198.63,88.58A89,89,0,0,1,188.9,188.9Z"/>
            </svg>
          )}
        </button>

        {isLoggedIn ? (
          <div className="mobile-user-info">
            <div className="mobile-user-details">
              <span className="mobile-user-role">{userRole === 'customer' ? 'Customer' : userRole === 'facility-owner' ? 'Facility Owner' : userRole === 'admin' ? 'Admin' : 'User'}</span>
              <span className="mobile-user-email">{userEmail}</span>
            </div>
            <div className="mobile-auth-buttons">
              <Link to="/profile" className="mobile-btn">Profile</Link>
              <button onClick={handleLogout} className="mobile-btn">Logout</button>
            </div>
          </div>
        ) : (
          <div className="mobile-auth-buttons">
            <Link to="/login" className="mobile-btn">Login</Link>
            <Link to="/signup" className="mobile-btn">Sign Up</Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default CustomerNavbar;
