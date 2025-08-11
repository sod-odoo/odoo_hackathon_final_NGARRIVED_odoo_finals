import React, { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useTheme } from '../../contexts/ThemeContext';

const UserManagement = () => {
  const { isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Mock data - replace with actual API call
  const users = [
    {
      id: 1,
      name: 'Sophia Carter',
      email: 'sophia.carter@email.com',
      phone: '(555) 123-4567',
      role: 'user',
      status: 'active',
      registrationDate: '01/15/2023',
      lastLoginDate: '05/20/2024',
      avatar: 'https://example.com/avatar1.jpg'
    },
    // Add more mock users here
  ];

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleExportCSV = () => {
    // Implement CSV export functionality
    console.log('Exporting to CSV...');
  };

  const handleBanUser = (userId) => {
    // Implement user ban functionality
    console.log('Banning user:', userId);
  };

  const handleUnbanUser = (userId) => {
    // Implement user unban functionality
    console.log('Unbanning user:', userId);
  };

  return (
    <AdminLayout>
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
              isDark ? 'bg-gray-800 text-white' : 'bg-[#eaf1f0] text-[#101817]'
            }`}
            onClick={() => {/* Implement role filter */}}
          >
            <span className="text-sm font-medium">Role</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
              <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
            </svg>
          </button>
          <button
            className={`flex h-8 items-center gap-2 rounded-lg px-4 ${
              isDark ? 'bg-gray-800 text-white' : 'bg-[#eaf1f0] text-[#101817]'
            }`}
            onClick={() => {/* Implement status filter */}}
          >
            <span className="text-sm font-medium">Status</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
              <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
            </svg>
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
                        style={{ backgroundImage: `url(${user.avatar})` }}
                      />
                    </td>
                    <td className={`h-[72px] px-4 py-2 text-sm ${isDark ? 'text-white' : 'text-[#101817]'}`}>
                      {user.name}
                    </td>
                    <td className={`h-[72px] px-4 py-2 text-sm ${isDark ? 'text-gray-400' : 'text-[#5c8a83]'}`}>
                      {user.email} {user.phone}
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
                        isDark ? 'bg-gray-700 text-white' : 'bg-[#eaf1f0] text-[#101817]'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className={`h-[72px] px-4 py-2 text-sm ${isDark ? 'text-gray-400' : 'text-[#5c8a83]'}`}>
                      {user.registrationDate}
                    </td>
                    <td className={`h-[72px] px-4 py-2 text-sm ${isDark ? 'text-gray-400' : 'text-[#5c8a83]'}`}>
                      {user.lastLoginDate}
                    </td>
                    <td className="h-[72px] px-4 py-2">
                      <button
                        onClick={() => user.status === 'banned' ? handleUnbanUser(user.id) : handleBanUser(user.id)}
                        className={`text-sm font-bold ${isDark ? 'text-red-400' : 'text-[#5c8a83]'}`}
                      >
                        {user.status === 'banned' ? 'Unban' : 'Ban'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center p-4 gap-2">
          <button className={`flex items-center justify-center w-10 h-10 ${isDark ? 'text-white' : 'text-[#101817]'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
              <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
            </svg>
          </button>
          {[1, 2, 3, '...', 10].map((page, index) => (
            <button
              key={index}
              className={`flex items-center justify-center w-10 h-10 rounded-full text-sm
                ${typeof page === 'number' && page === 1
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
          <button className={`flex items-center justify-center w-10 h-10 ${isDark ? 'text-white' : 'text-[#101817]'}`}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
              <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
            </svg>
          </button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default UserManagement;
