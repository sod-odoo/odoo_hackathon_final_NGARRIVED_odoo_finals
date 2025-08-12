import React, { useState, useEffect } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import adminService from '../../services/adminService';

const UserManagement = () => {
  const { isDark } = useTheme();
  const { adminUser } = useAdminAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [pagination, setPagination] = useState({
    page: 1,
    per_page: 10,
    total: 0,
    pages: 0
  });

  // Fetch users from API
  const fetchUsers = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      const data = await adminService.getUsers(page, pagination.per_page, selectedRole, searchQuery);
      setUsers(data.users || []);
      setPagination(data.pagination || {});
    } catch (err) {
      setError(err.message);
      console.error('Failed to fetch users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [selectedRole, searchQuery]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleRoleFilter = (role) => {
    setSelectedRole(role);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handleStatusFilter = (status) => {
    setSelectedStatus(status);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (page) => {
    setPagination(prev => ({ ...prev, page }));
    fetchUsers(page);
  };

  const handleExportCSV = () => {
    // Create CSV content
    const headers = ['Name', 'Email', 'Phone', 'Role', 'Status', 'Registration Date', 'Last Login'];
    const csvContent = [
      headers.join(','),
      ...users.map(user => [
        user.full_name,
        user.email,
        user.phone || '',
        user.role,
        user.is_banned ? 'banned' : 'active',
        new Date(user.created_at).toLocaleDateString(),
        user.last_login ? new Date(user.last_login).toLocaleDateString() : ''
      ].join(','))
    ].join('\n');

    // Download CSV file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'users_export.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleBanUser = async (userId) => {
    try {
      const reason = prompt('Please provide a reason for banning this user:');
      if (reason === null) return; // User cancelled

      await adminService.banUser(userId, reason);
      // Update user status in the list
      setUsers(prev => prev.map(user => 
        user.id === userId ? { ...user, is_banned: true } : user
      ));
      alert('User banned successfully');
    } catch (error) {
      console.error('Failed to ban user:', error);
      alert('Failed to ban user. Please try again.');
    }
  };

  const handleUnbanUser = async (userId) => {
    try {
      await adminService.unbanUser(userId);
      // Update user status in the list
      setUsers(prev => prev.map(user => 
        user.id === userId ? { ...user, is_banned: false } : user
      ));
      alert('User unbanned successfully');
    } catch (error) {
      console.error('Failed to unban user:', error);
      alert('Failed to unban user. Please try again.');
    }
  };

  if (error) {
    return (
      <div className={`w-full max-w-[1200px] mx-auto p-6 text-center ${isDark ? 'text-white' : 'text-[#101817]'}`}>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Error Loading Users</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
        </div>
        <button
          onClick={() => fetchUsers()}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
      <div className="flex flex-wrap justify-between gap-3 p-4">
        <div className="flex min-w-72 flex-col gap-3">
          <h1 className={`text-[32px] font-bold leading-tight ${isDark ? 'text-white' : 'text-[#101817]'}`}>
            User Management
          </h1>
          <p className={isDark ? 'text-gray-400' : 'text-[#5c8a83]'}>
            Manage players and facility owners
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-3">
        <div className="relative">
          <div className={`absolute left-4 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-400' : 'text-[#5c8a83]'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
              <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
            </svg>
          </div>
          <input
            type="search"
            placeholder="Search by name, email, or phone..."
            className={`form-input pl-12 pr-4 w-full h-12 rounded-lg ${
              isDark
                ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                : 'bg-[#eaf1f0] border-none text-[#101817] placeholder-[#5c8a83]'
            } focus:ring-0 focus:outline-none`}
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 p-3 flex-wrap">
        <button
          className={`flex h-8 items-center gap-2 rounded-lg px-4 ${
            selectedRole === 'all'
              ? isDark ? 'bg-blue-600 text-white' : 'bg-[#67ccbd] text-[#101817]'
              : isDark ? 'bg-gray-800 text-white' : 'bg-[#eaf1f0] text-[#101817]'
          }`}
          onClick={() => handleRoleFilter('all')}
        >
          <span className="text-sm font-medium">All Roles</span>
        </button>
        <button
          className={`flex h-8 items-center gap-2 rounded-lg px-4 ${
            selectedRole === 'user'
              ? isDark ? 'bg-blue-600 text-white' : 'bg-[#67ccbd] text-[#101817]'
              : isDark ? 'bg-gray-800 text-white' : 'bg-[#eaf1f0] text-[#101817]'
          }`}
          onClick={() => handleRoleFilter('user')}
        >
          <span className="text-sm font-medium">Users</span>
        </button>
        <button
          className={`flex h-8 items-center gap-2 rounded-lg px-4 ${
            selectedRole === 'owner'
              ? isDark ? 'bg-blue-600 text-white' : 'bg-[#67ccbd] text-[#101817]'
              : isDark ? 'bg-gray-800 text-white' : 'bg-[#eaf1f0] text-[#101817]'
          }`}
          onClick={() => handleRoleFilter('owner')}
        >
          <span className="text-sm font-medium">Facility Owners</span>
        </button>
        <button
          className={`flex h-8 items-center gap-2 rounded-lg px-4 ${
            selectedStatus === 'all'
              ? isDark ? 'bg-blue-600 text-white' : 'bg-[#67ccbd] text-[#101817]'
              : isDark ? 'bg-gray-800 text-white' : 'bg-[#eaf1f0] text-[#101817]'
          }`}
          onClick={() => handleStatusFilter('all')}
        >
          <span className="text-sm font-medium">All Status</span>
        </button>
        <button
          className={`flex h-8 items-center gap-2 rounded-lg px-4 ${
            selectedStatus === 'active'
              ? isDark ? 'bg-blue-600 text-white' : 'bg-[#67ccbd] text-[#101817]'
              : isDark ? 'bg-gray-800 text-white' : 'bg-[#eaf1f0] text-[#101817]'
          }`}
          onClick={() => handleStatusFilter('active')}
        >
          <span className="text-sm font-medium">Active</span>
        </button>
        <button
          className={`flex h-8 items-center gap-2 rounded-lg px-4 ${
            selectedStatus === 'banned'
              ? isDark ? 'bg-blue-600 text-white' : 'bg-[#67ccbd] text-[#101817]'
              : isDark ? 'bg-gray-800 text-white' : 'bg-[#eaf1f0] text-[#101817]'
          }`}
          onClick={() => handleStatusFilter('banned')}
        >
          <span className="text-sm font-medium">Banned</span>
        </button>
      </div>

      {/* Export Button */}
      <div className="flex px-4 py-3 justify-end">
        <button
          onClick={handleExportCSV}
          className={`flex h-10 px-4 items-center justify-center rounded-lg ${
            isDark ? 'bg-gray-800 text-white' : 'bg-[#eaf1f0] text-[#101817]'
          } text-sm font-bold`}
        >
          Export to CSV
        </button>
      </div>

      {/* Users Table */}
      <div className="px-4 py-3">
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className={isDark ? 'text-gray-400' : 'text-[#5c8a83]'}>Loading users...</p>
          </div>
        ) : (
          <div className={`overflow-hidden rounded-lg border ${
            isDark ? 'border-gray-700 bg-gray-800' : 'border-[#d4e2e0] bg-[#f9fbfb]'
          }`}>
            <table className="w-full">
              <thead>
                <tr>
                  <th className="w-14 px-4 py-3 text-left"></th>
                  <th className="w-[400px] px-4 py-3 text-left text-sm font-medium">Full Name</th>
                  <th className="w-[400px] px-4 py-3 text-left text-sm font-medium">Email & Phone</th>
                  <th className="w-60 px-4 py-3 text-left text-sm font-medium">Role</th>
                  <th className="w-60 px-4 py-3 text-left text-sm font-medium">Account Status</th>
                  <th className="w-[400px] px-4 py-3 text-left text-sm font-medium">Registration Date</th>
                  <th className="w-[400px] px-4 py-3 text-left text-sm font-medium">Last Login Date</th>
                  <th className="w-60 px-4 py-3 text-left text-sm font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className={`border-t ${isDark ? 'border-gray-700' : 'border-[#d4e2e0]'}`}>
                    <td className="h-[72px] px-4 py-2">
                      <div
                        className="w-10 h-10 rounded-full bg-cover bg-center"
                        style={{ 
                          backgroundImage: user.avatar_url 
                            ? `url(${user.avatar_url})` 
                            : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                        }}
                      />
                    </td>
                    <td className={`h-[72px] px-4 py-2 text-sm ${isDark ? 'text-white' : 'text-[#101817]'}`}>
                      {user.full_name}
                    </td>
                    <td className={`h-[72px] px-4 py-2 text-sm ${isDark ? 'text-gray-400' : 'text-[#5c8a83]'}`}>
                      {user.email}<br />
                      {user.phone || 'No phone'}
                    </td>
                    <td className="h-[72px] px-4 py-2">
                      <span className={`inline-block rounded-lg px-4 py-1 text-sm ${
                        isDark ? 'bg-gray-700 text-white' : 'bg-[#eaf1f0] text-[#101817]'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="h-[72px] px-4 py-2">
                      <span className={`inline-block rounded-lg px-4 py-1 text-sm ${
                        user.is_banned
                          ? isDark ? 'bg-red-900 text-red-200' : 'bg-red-100 text-red-800'
                          : isDark ? 'bg-green-900 text-green-200' : 'bg-green-100 text-green-800'
                      }`}>
                        {user.is_banned ? 'Banned' : 'Active'}
                      </span>
                    </td>
                    <td className={`h-[72px] px-4 py-2 text-sm ${isDark ? 'text-gray-400' : 'text-[#5c8a83]'}`}>
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                    <td className={`h-[72px] px-4 py-2 text-sm ${isDark ? 'text-gray-400' : 'text-[#5c8a83]'}`}>
                      {user.last_login ? new Date(user.last_login).toLocaleDateString() : 'Never'}
                    </td>
                    <td className="h-[72px] px-4 py-2">
                      {user.role !== 'admin' && (
                        <button
                          onClick={() => user.is_banned ? handleUnbanUser(user.id) : handleBanUser(user.id)}
                          className={`text-sm font-bold ${
                            user.is_banned 
                              ? isDark ? 'text-green-400' : 'text-green-600'
                              : isDark ? 'text-red-400' : 'text-red-600'
                          }`}
                        >
                          {user.is_banned ? 'Unban' : 'Ban'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="flex items-center justify-center p-4 gap-2">
          <button 
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={!pagination.has_prev}
            className={`flex items-center justify-center w-10 h-10 ${
              isDark ? 'text-white' : 'text-[#101817]'
            } ${!pagination.has_prev ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
              <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
            </svg>
          </button>
          
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`flex items-center justify-center w-10 h-10 rounded-full text-sm
                ${page === pagination.page
                  ? isDark
                    ? 'bg-blue-600 text-white'
                    : 'bg-[#eaf1f0] text-[#101817] font-bold'
                  : isDark
                  ? 'text-gray-400'
                  : 'text-[#101817]'
                }`}
            >
              {page}
            </button>
          ))}
          
          <button 
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={!pagination.has_next}
            className={`flex items-center justify-center w-10 h-10 ${
              isDark ? 'text-white' : 'text-[#101817]'
            } ${!pagination.has_next ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
              <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default UserManagement;