import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

const FacilityLayout = ({ children }) => {
  const { isDark } = useTheme();
  const location = useLocation();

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
            <button
              className={`flex items-center justify-center h-10 px-2.5 rounded-lg ${
                isDark ? 'bg-[#1f2e2c] text-white' : 'bg-[#eaf1f0] text-[#101817]'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                <path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z" />
              </svg>
            </button>
            <div className="size-10 rounded-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("/path/to/facility-owner-avatar.jpg")' }} />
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
