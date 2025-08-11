import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import './AdminReports.css';

const AdminReports = () => {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReportType, setSelectedReportType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedDateRange, setSelectedDateRange] = useState('all');

  // Mock reports data
  const reports = [
    {
      id: 1,
      type: 'inappropriate-content',
      status: 'pending',
      reporter: 'John Doe',
      reportedUser: 'Mike Smith',
      description: 'User posted inappropriate content in facility review',
      date: '2024-01-20',
      priority: 'high'
    },
    {
      id: 2,
      type: 'fraud',
      status: 'investigating',
      reporter: 'Jane Wilson',
      reportedUser: 'Sarah Johnson',
      description: 'Suspicious booking patterns and payment issues',
      date: '2024-01-19',
      priority: 'critical'
    },
    {
      id: 3,
      type: 'harassment',
      status: 'resolved',
      reporter: 'Bob Brown',
      reportedUser: 'Alex Davis',
      description: 'User reported harassment during facility visit',
      date: '2024-01-18',
      priority: 'high'
    },
    {
      id: 4,
      type: 'facility-violation',
      status: 'pending',
      reporter: 'Admin System',
      reportedUser: 'City Sports Center',
      description: 'Facility operating without proper permits',
      date: '2024-01-17',
      priority: 'medium'
    }
  ];

  const reportTypes = [
    { id: 'all', label: 'All Types' },
    { id: 'inappropriate-content', label: 'Inappropriate Content' },
    { id: 'fraud', label: 'Fraud' },
    { id: 'harassment', label: 'Harassment' },
    { id: 'facility-violation', label: 'Facility Violation' }
  ];

  const statuses = [
    { id: 'all', label: 'All Statuses' },
    { id: 'pending', label: 'Pending' },
    { id: 'investigating', label: 'Investigating' },
    { id: 'resolved', label: 'Resolved' },
    { id: 'dismissed', label: 'Dismissed' }
  ];

  const dateRanges = [
    { id: 'all', label: 'All Time' },
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical':
        return 'priority-critical';
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return '';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'investigating':
        return 'status-investigating';
      case 'resolved':
        return 'status-resolved';
      case 'dismissed':
        return 'status-dismissed';
      default:
        return '';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'inappropriate-content':
        return 'Inappropriate Content';
      case 'fraud':
        return 'Fraud';
      case 'harassment':
        return 'Harassment';
      case 'facility-violation':
        return 'Facility Violation';
      default:
        return type;
    }
  };

  const handleReportAction = (reportId, action) => {
    switch (action) {
      case 'investigate':
        console.log(`Start investigation for report ${reportId}`);
        break;
      case 'resolve':
        console.log(`Resolve report ${reportId}`);
        break;
      case 'dismiss':
        if (window.confirm('Are you sure you want to dismiss this report?')) {
          console.log(`Dismiss report ${reportId}`);
        }
        break;
      case 'escalate':
        console.log(`Escalate report ${reportId}`);
        break;
      default:
        break;
    }
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.reporter.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.reportedUser.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = selectedReportType === 'all' || report.type === selectedReportType;
    const matchesStatus = selectedStatus === 'all' || report.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className={`admin-reports ${isDark ? 'dark' : 'light'}`}>
      <div className="layout-container">
        {/* Header */}
        <header className="admin-header">
          <div className="header-brand">
            <div className="logo-icon">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" fill="currentColor"></path>
              </svg>
            </div>
            <h2 className="brand-title">Admin Panel</h2>
          </div>
          
          <div className="header-navigation">
            <a className="nav-link" href="/admin/dashboard">Dashboard</a>
            <a className="nav-link" href="/admin/users">Users</a>
            <a className="nav-link" href="/admin/facilities">Facilities</a>
            <a className="nav-link active" href="/admin/reports">Reports</a>
            <a className="nav-link" href="/admin/settings">Settings</a>
          </div>
          
          <div className="profile-avatar">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQQbqge72NFmP1o4uJ5Xgs4GuIppiDGk55evWdDDDvw_AP4ZWWOPILM1bk_TT4vDxXlh2eN9nPPGoztcqgXTF1Vv01tv4GR4RUI10rTep9b4G7jrixjhAXeTCL_uAKqXzvzvvhDF27-92mEgAzV2_vfzX_CTyX93Groyo_zB0BHdqNP4f03a0ViMHctEX8Kk6SoUXeXTzBGKnoeM9XuJ2L3G2QCET7-im92K7zVxmicfr2h-W5y4wQdAzIZa0O2cfgJUI9Iu4VqQg" 
              alt="Admin Profile" 
            />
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
                Reports & Moderation
              </motion.h1>
              <p className="page-subtitle">Manage user and facility reports, ensuring a safe and compliant platform.</p>
            </div>
            
            <motion.button
              className="create-report-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Create Report
            </motion.button>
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
                placeholder="Search by ID, name, or keyword"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-buttons">
              {reportTypes.map((type) => (
                <motion.button
                  key={type.id}
                  className={`filter-btn ${selectedReportType === type.id ? 'active' : ''}`}
                  onClick={() => setSelectedReportType(type.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {type.label}
                </motion.button>
              ))}
              
              {statuses.map((status) => (
                <motion.button
                  key={status.id}
                  className={`filter-btn ${selectedStatus === status.id ? 'active' : ''}`}
                  onClick={() => setSelectedStatus(status.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {status.label}
                </motion.button>
              ))}
              
              {dateRanges.map((range) => (
                <motion.button
                  key={range.id}
                  className={`filter-btn ${selectedDateRange === range.id ? 'active' : ''}`}
                  onClick={() => setSelectedDateRange(range.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {range.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Reports Table */}
          <div className="reports-table-container">
            <table className="reports-table">
              <thead>
                <tr>
                  <th>Report Details</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredReports.map((report, index) => (
                    <motion.tr
                      key={report.id}
                      className="report-row"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <td className="report-details">
                        <div className="report-info">
                          <div className="report-header">
                            <span className="report-id">#{report.id}</span>
                            <span className={`priority-badge ${getPriorityColor(report.priority)}`}>
                              {report.priority.charAt(0).toUpperCase() + report.priority.slice(1)}
                            </span>
                          </div>
                          <p className="report-description">{report.description}</p>
                          <div className="report-users">
                            <span className="reporter">Reporter: {report.reporter}</span>
                            <span className="reported-user">Reported: {report.reportedUser}</span>
                          </div>
                        </div>
                      </td>
                      <td className="report-type">
                        <span className="type-badge">
                          {getTypeLabel(report.type)}
                        </span>
                      </td>
                      <td className="report-status">
                        <span className={`status-badge ${getStatusColor(report.status)}`}>
                          {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                        </span>
                      </td>
                      <td className="report-priority">
                        <span className={`priority-indicator ${getPriorityColor(report.priority)}`}>
                          {report.priority.charAt(0).toUpperCase() + report.priority.slice(1)}
                        </span>
                      </td>
                      <td className="report-date">{report.date}</td>
                      <td className="report-actions">
                        <div className="action-buttons">
                          {report.status === 'pending' && (
                            <motion.button
                              className="action-btn investigate"
                              onClick={() => handleReportAction(report.id, 'investigate')}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              title="Start Investigation"
                            >
                              🔍
                            </motion.button>
                          )}
                          
                          {report.status === 'investigating' && (
                            <motion.button
                              className="action-btn resolve"
                              onClick={() => handleReportAction(report.id, 'resolve')}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              title="Resolve Report"
                            >
                              ✅
                            </motion.button>
                          )}
                          
                          <motion.button
                            className="action-btn escalate"
                            onClick={() => handleReportAction(report.id, 'escalate')}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            title="Escalate Report"
                          >
                            ⬆️
                          </motion.button>
                          
                          <motion.button
                            className="action-btn dismiss"
                            onClick={() => handleReportAction(report.id, 'dismiss')}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            title="Dismiss Report"
                          >
                            ❌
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
              <span className="pagination-number">8</span>
            </div>
            <button className="pagination-btn">Next →</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
