import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import './AdminUserManagement.css';

const AdminUserManagement = () => {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Mock user data
  const users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      role: 'customer',
      status: 'active',
      joinDate: '2024-01-15',
      lastActive: '2024-01-20'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      role: 'facility-owner',
      status: 'active',
      joinDate: '2024-01-10',
      lastActive: '2024-01-19'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike.johnson@example.com',
      role: 'customer',
      status: 'suspended',
      joinDate: '2024-01-05',
      lastActive: '2024-01-18'
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      email: 'sarah.wilson@example.com',
      role: 'facility-owner',
      status: 'pending',
      joinDate: '2024-01-12',
      lastActive: '2024-01-17'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Users' },
    { id: 'customers', label: 'Customers' },
    { id: 'facility-owners', label: 'Facility Owners' },
    { id: 'active', label: 'Active' },
    { id: 'suspended', label: 'Suspended' },
    { id: 'pending', label: 'Pending' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'status-active';
      case 'suspended':
        return 'status-suspended';
      case 'pending':
        return 'status-pending';
      default:
        return '';
    }
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case 'customer':
        return 'Customer';
      case 'facility-owner':
        return 'Facility Owner';
      default:
        return role;
    }
  };

  const handleUserAction = (userId, action) => {
    switch (action) {
      case 'edit':
        console.log(`Edit user ${userId}`);
        break;
      case 'suspend':
        console.log(`Suspend user ${userId}`);
        break;
      case 'activate':
        console.log(`Activate user ${userId}`);
        break;
      case 'delete':
        if (window.confirm('Are you sure you want to delete this user?')) {
          console.log(`Delete user ${userId}`);
        }
        break;
      default:
        break;
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'customers') return user.role === 'customer' && matchesSearch;
    if (selectedFilter === 'facility-owners') return user.role === 'facility-owner' && matchesSearch;
    if (selectedFilter === 'active') return user.status === 'active' && matchesSearch;
    if (selectedFilter === 'suspended') return user.status === 'suspended' && matchesSearch;
    if (selectedFilter === 'pending') return user.status === 'pending' && matchesSearch;
    
    return matchesSearch;
  });

  return (
    <div className={`admin-user-management ${isDark ? 'dark' : 'light'}`}>
      <div className="layout-container">
        {/* Header */}
        <header className="admin-header">
          <div className="header-brand">
            <div className="logo-icon">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 7.27094L4 42.4379Z" fill="currentColor"></path>
              </svg>
            </div>
            <h2 className="brand-title">QuickCourt</h2>
          </div>
          
          <div className="header-navigation">
            <a className="nav-link" href="/admin/dashboard">Dashboard</a>
            <a className="nav-link" href="/admin/bookings">Bookings</a>
            <a className="nav-link" href="/admin/facilities">Facilities</a>
            <a className="nav-link active" href="/admin/users">Users</a>
            <a className="nav-link" href="/admin/reports">Reports</a>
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
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMFu8mTcKsJBK7DgT5Wi4IxejqbRR2y0qh7fCYuSj9Q9cQAolFtslMmBb4OYb9fPqCkGoihL1rvOmmrDMNMQc3J8KCUFL0ZFCF2wzNgI_kMRNreAxsDZL7niZpfWLJhc85rNl0Bc6ZdHs-iQAonRYuZ5cwEgWIu9195tfRwTGkD4egQykHtqh67UfHmFmVW-BZkafvALVgxu58ZHrV7DCxrUBc8xLpK-l30jJxDeXCuPlKijxUQTNFjIHEZVd4OW173umyL2amlHw" 
                alt="Admin Profile" 
              />
            </div>
          </div>
        </header>

        <div className="main-content">
          <div className="content-header">
            <div className="header-text">
              <motion.h1 
                className="page-title"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                User Management
              </motion.h1>
              <p className="page-subtitle">Manage players and facility owners</p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="search-filters">
            <div className="search-container">
              <div className="search-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search by name or email"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-buttons">
              {filters.map((filter) => (
                <motion.button
                  key={filter.id}
                  className={`filter-btn ${selectedFilter === filter.id ? 'active' : ''}`}
                  onClick={() => setSelectedFilter(filter.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {filter.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Users Table */}
          <div className="users-table-container">
            <table className="users-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Join Date</th>
                  <th>Last Active</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredUsers.map((user, index) => (
                    <motion.tr
                      key={user.id}
                      className="user-row"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <td className="user-info">
                        <div className="user-avatar">
                          <img 
                            src={`https://ui-avatars.com/api/?name=${user.name}&background=random`}
                            alt={user.name}
                          />
                        </div>
                        <div className="user-details">
                          <p className="user-name">{user.name}</p>
                          <p className="user-email">{user.email}</p>
                        </div>
                      </td>
                      <td className="user-role">
                        <span className={`role-badge ${user.role}`}>
                          {getRoleLabel(user.role)}
                        </span>
                      </td>
                      <td className="user-status">
                        <span className={`status-badge ${getStatusColor(user.status)}`}>
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </span>
                      </td>
                      <td className="join-date">{user.joinDate}</td>
                      <td className="last-active">{user.lastActive}</td>
                      <td className="user-actions">
                        <div className="action-buttons">
                          <motion.button
                            className="action-btn edit"
                            onClick={() => handleUserAction(user.id, 'edit')}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            title="Edit User"
                          >
                            ✏️
                          </motion.button>
                          
                          {user.status === 'active' ? (
                            <motion.button
                              className="action-btn suspend"
                              onClick={() => handleUserAction(user.id, 'suspend')}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              title="Suspend User"
                            >
                              ⏸️
                            </motion.button>
                          ) : (
                            <motion.button
                              className="action-btn activate"
                              onClick={() => handleUserAction(user.id, 'activate')}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              title="Activate User"
                            >
                              ▶️
                            </motion.button>
                          )}
                          
                          <motion.button
                            className="action-btn delete"
                            onClick={() => handleUserAction(user.id, 'delete')}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            title="Delete User"
                          >
                            🗑️
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="pagination">
            <button className="pagination-btn" disabled>← Previous</button>
            <div className="pagination-numbers">
              <span className="pagination-number active">1</span>
              <span className="pagination-number">2</span>
              <span className="pagination-number">3</span>
              <span className="pagination-dots">...</span>
              <span className="pagination-number">10</span>
            </div>
            <button className="pagination-btn">Next →</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUserManagement;
