import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

const FacilityLayout = ({ children }) => {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [userEmail, setUserEmail] = useState('');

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
    navigate('/');
  };

  const navLinks = [
    { path: '/facility/dashboard', label: 'Dashboard' },
    { path: '/facility/management', label: 'Facility Management' },
    { path: '/facility/time-slots', label: 'Time Slots' },
    { path: '/facility/bookings', label: 'Bookings' },
    { path: '/facility/profile', label: 'Profile' }
  ];

  return (
    <div className={`relative flex size-full min-h-screen flex-col ${isDark ? 'bg-[#141f1d]' : 'bg-[#f9fbfb]'}`}>
      <div className="layout-container flex h-full grow flex-col">
        <header className={`flex items-center justify-between whitespace-nowrap border-b border-solid ${isDark ? 'border-[#3d5c57]' : 'border-[#d4e2e0]'} px-10 py-3`}>
          <div className="flex items-center gap-8">
            <Link to="/" className={`flex items-center gap-4 ${isDark ? 'text-white' : 'text-[#101817]'}`}>
              <div className="size-4">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">QuickCourt</h2>
            </Link>
            <nav className="flex items-center gap-9">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium leading-normal ${
                    location.pathname === link.path
                      ? isDark
                        ? 'text-[#67ccbd]'
                        : 'text-[#101817]'
                      : isDark
                      ? 'text-[#9dbeb9] hover:text-white'
                      : 'text-[#5c8a83] hover:text-[#101817]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex flex-1 justify-end gap-8">
            <div className="relative flex items-center min-w-40 h-10 max-w-64">
              <div className={`absolute left-4 ${isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
                </svg>
              </div>
              <input
                type="search"
                placeholder="Search"
                className={`form-input pl-12 pr-4 w-full h-full rounded-lg ${
                  isDark
                    ? 'bg-[#1f2e2c] border-[#3d5c57] text-white placeholder-[#9dbeb9]'
                    : 'bg-[#eaf1f0] border-none text-[#101817] placeholder-[#5c8a83]'
                } focus:ring-0 focus:outline-none`}
              />
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`flex items-center justify-center h-10 px-2.5 rounded-lg ${
                isDark ? 'bg-[#1f2e2c] text-white hover:bg-[#2b403d]' : 'bg-[#eaf1f0] text-[#101817] hover:bg-[#d4e2e0]'
              } transition-colors duration-200`}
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

            {/* Notifications */}
            <button
              className={`flex items-center justify-center h-10 px-2.5 rounded-lg ${
                isDark ? 'bg-[#1f2e2c] text-white hover:bg-[#2b403d]' : 'bg-[#eaf1f0] text-[#101817] hover:bg-[#d4e2e0]'
              } transition-colors duration-200`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                <path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" />
              </svg>
            </button>

            {/* User Menu */}
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                  <span className={`text-xs font-medium ${isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}`}>
                    {userRole === 'facility-owner' ? 'Facility Owner' : userRole === 'admin' ? 'Admin' : 'Customer'}
                  </span>
                  <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-[#101817]'}`}>
                    {userEmail}
                  </span>
                </div>
                <Link to="/facility/profile" className="size-10 rounded-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("/path/to/facility-owner-avatar.jpg")' }} />
                <button
                  onClick={handleLogout}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isDark 
                      ? 'bg-[#1f2e2c] text-white border border-[#3d5c57] hover:bg-[#2b403d]' 
                      : 'bg-[#eaf1f0] text-[#101817] border border-[#d4e2e0] hover:bg-[#d4e2e0]'
                  }`}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  to="/login"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isDark 
                      ? 'bg-[#1f2e2c] text-white border border-[#3d5c57] hover:bg-[#2b403d]' 
                      : 'bg-[#eaf1f0] text-[#101817] border border-[#d4e2e0] hover:bg-[#d4e2e0]'
                  }`}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isDark 
                      ? 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]' 
                      : 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]'
                  }`}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </header>
        <main className="flex-1 px-40 py-5">
          {children}
        </main>
      </div>
    </div>
  );
};

export default FacilityLayout;
