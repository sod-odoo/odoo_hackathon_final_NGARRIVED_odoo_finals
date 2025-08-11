import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for dashboard
  const dashboardStats = [
    { title: 'Total Users', value: '1,234', change: '+12%', changeType: 'positive' },
    { title: 'Total Facility Owners', value: '567', change: '-5%', changeType: 'negative' },
    { title: 'Total Bookings', value: '8,901', change: '+8%', changeType: 'positive' },
    { title: 'Total Active Courts', value: '345', change: '+3%', changeType: 'positive' }
  ];

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠', active: true },
    { id: 'users', label: 'Users Management', icon: '👥' },
    { id: 'facilities', label: 'Facility Owners', icon: '💼' },
    { id: 'bookings', label: 'Bookings', icon: '📅' },
    { id: 'courts', label: 'Courts', icon: '⚖️' },
    { id: 'reports', label: 'Reports', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const handleNavigation = (itemId) => {
    switch (itemId) {
      case 'users':
        navigate('/admin/users');
        break;
      case 'facilities':
        navigate('/admin/facilities');
        break;
      case 'bookings':
        navigate('/admin/bookings');
        break;
      case 'courts':
        navigate('/admin/courts');
        break;
      case 'reports':
        navigate('/admin/reports');
        break;
      case 'settings':
        navigate('/admin/settings');
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className={`admin-dashboard ${isDark ? 'dark' : 'light'}`}>
      <div className="layout-container">
        {/* Header */}
        <header className="admin-header">
          <div className="header-brand">
            <div className="logo-icon">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" fill="currentColor"></path>
              </svg>
            </div>
            <h2 className="brand-title">QuickCourt</h2>
          </div>
          
          <div className="header-actions">
            <div className="search-container">
              <div className="search-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            
            <button className="notification-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                <path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z"></path>
              </svg>
            </button>
            
            <div className="profile-avatar">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnAjhZbuEK_C81oTlWhHC3dW0XJVTJPlodQEGSJd7LmiJbDIvTu5mYZtdYsyqHYKmQ459gnX6oe3Z_Oir9Y97S8PyQRU-P8VzDcfuR3BTKmVGVFGRsHoLRxbjSDoYQhHoIhRpZ2VkiIMJDW1dKhocNcR-foLEEZ3wOa4oX5iEYER6pSQrQoQ0BiKDj35TsZ_wKrkKBAqjGhLYmcAxv7AfJlGlcerW-755J1JTJ9eZzKg2MyOYBBYqKrCcCJrrVUnhVwVE3NlYs_-M" 
                alt="Admin Profile" 
              />
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          {/* Sidebar Navigation */}
          <div className="sidebar">
            <div className="sidebar-content">
              <h1 className="sidebar-title">QuickCourt</h1>
              
              <div className="nav-items">
                {navigationItems.map((item) => (
                  <motion.div
                    key={item.id}
                    className={`nav-item ${item.active ? 'active' : ''}`}
                    onClick={() => handleNavigation(item.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    <span className="nav-label">{item.label}</span>
                  </motion.div>
                ))}
              </div>
              
              <div className="sidebar-footer">
                <motion.div
                  className="nav-item logout-item"
                  onClick={handleLogout}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="nav-icon">←</span>
                  <span className="nav-label">Logout</span>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="main-content">
            <motion.h2 
              className="page-title"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Dashboard
            </motion.h2>

            {/* Stats Cards */}
            <div className="stats-grid">
              {dashboardStats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  className="stat-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <p className="stat-title">{stat.title}</p>
                  <p className="stat-value">{stat.value}</p>
                  <p className={`stat-change ${stat.changeType}`}>{stat.change}</p>
                </motion.div>
              ))}
            </div>

            {/* Booking Activity Chart */}
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Booking Activity
            </motion.h2>
            
            <div className="chart-section">
              <motion.div 
                className="chart-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <p className="chart-title">Booking Activity Over Time</p>
                <p className="chart-value">1234</p>
                <div className="chart-meta">
                  <p className="chart-period">Last 7 Months</p>
                  <p className="chart-change positive">+12%</p>
                </div>
                <div className="chart-placeholder">
                  <svg width="100%" height="148" viewBox="-3 0 478 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25V149H326.769H0V109Z"
                      fill="url(#paint0_linear_1131_5935)"
                    ></path>
                    <defs>
                      <linearGradient id="paint0_linear_1131_5935" x1="236" y1="1" x2="236" y2="149" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#67CCBD"/>
                        <stop offset="1" stopColor="#67CCBD" stopOpacity="0.5"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
