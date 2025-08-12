import React, { useState, useEffect } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import adminService from '../../services/adminService';

const FacilityCard = ({ facility, onApprove, onReject, loading }) => {
  const { isDark } = useTheme();
  const [comment, setComment] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const handleAction = async (action) => {
    if (action === 'reject' && !comment.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }

    setActionLoading(true);
    try {
      if (action === 'approve') {
        await onApprove(facility.id, comment);
      } else {
        await onReject(facility.id, comment);
      }
      setComment('');
    } catch (error) {
      console.error(`Failed to ${action} facility:`, error);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className={`p-4 border rounded-lg ${
      isDark ? 'border-gray-700 bg-gray-800' : 'border-[#d4e2e0] bg-white'
    }`}>
      <div className="flex items-stretch justify-between gap-4 rounded-xl">
        <div className="flex flex-[2_2_0px] flex-col gap-4">
          <div className="flex flex-col gap-1">
            <p className={`text-sm font-normal leading-normal ${isDark ? 'text-gray-400' : 'text-[#60808a]'}`}>
              Submitted: {new Date(facility.created_at).toLocaleDateString()}
            </p>
            <p className={`text-base font-bold leading-tight ${isDark ? 'text-white' : 'text-[#111618]'}`}>
              {facility.name}
            </p>
            <p className={`text-sm font-normal leading-normal ${isDark ? 'text-gray-400' : 'text-[#60808a]'}`}>
              {facility.address}
            </p>
            {facility.owner && (
              <p className={`text-sm font-normal leading-normal ${isDark ? 'text-gray-400' : 'text-[#60808a]'}`}>
                Owner: {facility.owner.full_name} ({facility.owner.email})
              </p>
            )}
          </div>
          <button className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-8 px-4 flex-row-reverse ${
            isDark ? 'bg-gray-800 text-white' : 'bg-[#f0f3f5] text-[#111618]'
          } text-sm font-medium leading-normal w-fit`}>
            View Details
          </button>
        </div>
        <div
          className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl flex-1"
          style={{ 
            backgroundImage: facility.image_url 
              ? `url(${facility.image_url})` 
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}
        />
      </div>

      <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
        <label className="flex flex-col min-w-40 flex-1">
          <textarea
            placeholder="Add a comment (required for rejection)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl ${
              isDark
                ? 'text-white border-gray-700 bg-gray-800 focus:border-gray-600 placeholder-gray-400'
                : 'text-[#111618] border-[#dbe3e6] bg-white focus:border-[#dbe3e6] placeholder-[#60808a]'
            } focus:outline-0 focus:ring-0 min-h-36 p-[15px] text-base font-normal leading-normal`}
          />
        </label>
      </div>

      <div className="flex justify-stretch">
        <div className="flex flex-1 gap-3 flex-wrap px-4 py-3 justify-end">
          <button
            onClick={() => handleAction('reject')}
            disabled={actionLoading || loading}
            className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${
              isDark ? 'bg-gray-700 text-white' : 'bg-[#f0f3f5] text-[#111618]'
            } text-sm font-bold leading-normal tracking-[0.015em] ${
              actionLoading || loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {actionLoading ? 'Rejecting...' : 'Reject'}
          </button>
          <button
            onClick={() => handleAction('approve')}
            disabled={actionLoading || loading}
            className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${
              isDark ? 'bg-blue-600 text-white' : 'bg-[#0db9f2] text-[#111618]'
            } text-sm font-bold leading-normal tracking-[0.015em] ${
              actionLoading || loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {actionLoading ? 'Approving...' : 'Approve'}
          </button>
        </div>
      </div>
    </div>
  );
};

const FacilityApproval = () => {
  const { isDark } = useTheme();
  const { adminUser } = useAdminAuth();
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    per_page: 10,
    total: 0,
    pages: 0
  });
  const [filters, setFilters] = useState({
    sportType: '',
    location: '',
    submissionDate: ''
  });
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch pending facilities
  const fetchPendingFacilities = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      const data = await adminService.getPendingFacilities(page, pagination.per_page);
      setFacilities(data.facilities || []);
      setPagination(data.pagination || {});
    } catch (err) {
      setError(err.message);
      console.error('Failed to fetch pending facilities:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingFacilities();
  }, []);

  const handleApprove = async (facilityId, comment) => {
    try {
      await adminService.approveFacility(facilityId, comment);
      // Remove the approved facility from the list
      setFacilities(prev => prev.filter(f => f.id !== facilityId));
      // Refresh the list
      fetchPendingFacilities(pagination.page);
    } catch (error) {
      console.error('Failed to approve facility:', error);
      alert('Failed to approve facility. Please try again.');
    }
  };

  const handleReject = async (facilityId, comment) => {
    try {
      await adminService.rejectFacility(facilityId, comment);
      // Remove the rejected facility from the list
      setFacilities(prev => prev.filter(f => f.id !== facilityId));
      // Refresh the list
      fetchPendingFacilities(pagination.page);
    } catch (error) {
      console.error('Failed to reject facility:', error);
      alert('Failed to reject facility. Please try again.');
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePageChange = (page) => {
    setPagination(prev => ({ ...prev, page }));
    fetchPendingFacilities(page);
  };

  const handleSearch = () => {
    // Reset to first page when searching
    setPagination(prev => ({ ...prev, page: 1 }));
    fetchPendingFacilities(1);
  };

  if (error) {
    return (
      <div className={`w-full max-w-[1200px] mx-auto p-6 text-center ${isDark ? 'text-white' : 'text-[#101817]'}`}>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Error Loading Facilities</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
        </div>
        <button
          onClick={() => fetchPendingFacilities()}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="gap-1 px-6 flex flex-1 justify-center py-5">
      {/* Filters Sidebar */}
      <div className="layout-content-container flex flex-col w-80">
        <h3 className={`text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4 ${
          isDark ? 'text-white' : 'text-[#111618]'
        }`}>
          Filters
        </h3>
        
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <select
              name="sportType"
              value={filters.sportType}
              onChange={handleFilterChange}
              className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl ${
                isDark
                  ? 'text-white border-gray-700 bg-gray-800 focus:border-gray-600'
                  : 'text-[#111618] border-[#dbe3e6] bg-white focus:border-[#dbe3e6]'
              } focus:outline-0 focus:ring-0 h-14 p-[15px] text-base font-normal leading-normal`}
            >
              <option value="">Sport Type</option>
              <option value="basketball">Basketball</option>
              <option value="tennis">Tennis</option>
              <option value="fitness">Fitness</option>
              <option value="badminton">Badminton</option>
            </select>
          </label>
        </div>

        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <select
              name="location"
              value={filters.location}
              onChange={handleFilterChange}
              className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl ${
                isDark
                  ? 'text-white border-gray-700 bg-gray-800 focus:border-gray-600'
                  : 'text-[#111618] border-[#dbe3e6] bg-white focus:border-[#dbe3e6]'
              } focus:outline-0 focus:ring-0 h-14 p-[15px] text-base font-normal leading-normal`}
            >
              <option value="">Location</option>
              <option value="downtown">Downtown</option>
              <option value="lakeside">Lakeside</option>
              <option value="mountain-view">Mountain View</option>
            </select>
          </label>
        </div>

        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <select
              name="submissionDate"
              value={filters.submissionDate}
              onChange={handleFilterChange}
              className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl ${
                isDark
                  ? 'text-white border-gray-700 bg-gray-800 focus:border-gray-600'
                  : 'text-[#111618] border-[#dbe3e6] bg-white focus:border-[#dbe3e6]'
              } focus:outline-0 focus:ring-0 h-14 p-[15px] text-base font-normal leading-normal`}
            >
              <option value="">Submission Date</option>
              <option value="today">Today</option>
              <option value="this-week">This Week</option>
              <option value="this-month">This Month</option>
            </select>
          </label>
        </div>
      </div>

      {/* Main Content */}
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        {/* Search Bar */}
        <div className="px-4 py-3">
          <div className="flex gap-3">
            <label className="flex flex-col min-w-40 h-12 w-full flex-1">
              <div className="flex w-full flex-1 items-stretch rounded-xl h-full">
                <div className={`flex items-center justify-center pl-4 ${
                  isDark ? 'text-gray-400 bg-gray-800' : 'text-[#60808a] bg-[#f0f3f5]'
                }`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
                  </svg>
                </div>
                <input
                  placeholder="Search facilities"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl ${
                    isDark
                      ? 'text-white bg-gray-800 border-none placeholder-gray-400'
                      : 'text-[#111618] bg-[#f0f3f5] border-none placeholder-[#60808a]'
                  } focus:outline-0 focus:ring-0 h-full px-4 pl-2 text-base font-normal leading-normal`}
                />
              </div>
            </label>
            <button
              onClick={handleSearch}
              className={`px-4 py-2 rounded-lg font-medium ${
                isDark ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-[#67ccbd] text-[#101817] hover:bg-[#5bb3a4]'
              } transition-colors`}
            >
              Search
            </button>
          </div>
        </div>

        {/* Active Filters */}
        <div className="flex gap-3 p-3 flex-wrap pr-4">
          {Object.entries(filters).map(([key, value]) => value && (
            <div key={key} className={`flex h-8 items-center justify-center rounded-xl px-4 ${
              isDark ? 'bg-gray-800 text-white' : 'bg-[#f0f3f5] text-[#111618]'
            }`}>
              <p className="text-sm font-medium leading-normal">
                {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}: {value}
              </p>
            </div>
          ))}
        </div>

        {/* Pending Facilities */}
        <h3 className={`text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4 ${
          isDark ? 'text-white' : 'text-[#111618]'
        }`}>
          Pending Facilities ({pagination.total || 0})
        </h3>

        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className={isDark ? 'text-gray-400' : 'text-[#5c8a83]'}>Loading facilities...</p>
          </div>
        ) : facilities.length === 0 ? (
          <div className="p-8 text-center">
            <p className={isDark ? 'text-gray-400' : 'text-[#5c8a83]'}>
              No pending facilities found.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {facilities.map(facility => (
              <FacilityCard
                key={facility.id}
                facility={facility}
                onApprove={handleApprove}
                onReject={handleReject}
                loading={loading}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex items-center justify-center p-4">
            <button 
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={!pagination.has_prev}
              className={`flex items-center justify-center w-10 h-10 ${
                isDark ? 'text-white' : 'text-[#111618]'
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
                className={`flex items-center justify-center w-10 h-10 rounded-full text-sm ${
                  page === pagination.page
                    ? isDark
                      ? 'bg-blue-600 text-white font-bold'
                      : 'bg-[#f0f3f5] text-[#111618] font-bold'
                    : isDark
                    ? 'text-gray-400'
                    : 'text-[#111618]'
                }`}
              >
                {page}
              </button>
            ))}
            
            <button 
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={!pagination.has_next}
              className={`flex items-center justify-center w-10 h-10 ${
                isDark ? 'text-white' : 'text-[#111618]'
              } ${!pagination.has_next ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
                <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FacilityApproval;
