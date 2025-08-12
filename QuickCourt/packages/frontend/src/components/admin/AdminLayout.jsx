import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

const AdminLayout = ({ children }) => {
  const { isDark } = useTheme();
  const { adminUser, logout } = useAdminAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/facility-approval', label: 'Facility Approval' },
    { path: '/admin/user-management', label: 'User Management' }
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-[#f9fbfb]'}`}>
      <header className={`flex items-center justify-between whitespace-nowrap border-b border-solid ${
        isDark ? 'border-gray-700 bg-gray-800' : 'border-b-[#eaf1f0] bg-white'
      } px-6 py-4 shadow-sm`}>
        <div className="flex items-center gap-8">
          <Link to="/admin/dashboard" className={`flex items-center gap-4 ${isDark ? 'text-white' : 'text-[#101817]'}`}>
            <div className="size-4">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">QuickCourt Admin</h2>
          </Link>
          <nav className="flex items-center gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium leading-normal transition-colors duration-200 ${
                  location.pathname === link.path
                    ? isDark
                      ? 'text-blue-400'
                      : 'text-[#67ccbd]'
                    : isDark
                    ? 'text-gray-400 hover:text-white'
                    : 'text-[#5c8a83] hover:text-[#101817]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            {adminUser && (
              <Link
                to="/admin/profile"
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  location.pathname === '/admin/profile'
                    ? isDark
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#67ccbd] text-white'
                    : isDark
                    ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                    : 'text-[#5c8a83] hover:text-[#101817] hover:bg-[#eaf1f0]'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c15.84-27.41,37.21-44.94,63.07-52.47a64,64,0,1,1,65.92,0c25.86,7.53,47.23,25.06,63.07,52.47a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" />
                </svg>
                {adminUser.full_name || 'Profile'}
              </Link>
            )}
            <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-[#5c8a83]'}`}>Admin</span>
          </div>
          <button
            onClick={handleLogout}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
              isDark 
                ? 'bg-red-600 hover:bg-red-700 text-white' 
                : 'bg-red-500 hover:bg-red-600 text-white'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256">
              <path d="M112,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h56a8,8,0,0,1,0,16H56V208h48a8,8,0,0,1,0,16Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L196.69,120H104a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40a8,8,0,0,0,0-11.32Z" />
            </svg>
            Logout
          </button>
        </div>
      </header>
      <main className="flex-1 py-6">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
