import React, { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useTheme } from '../../contexts/ThemeContext';

// Mock data - replace with actual API calls
const mockFacilities = [
  {
    id: 1,
    name: 'City Sports Center',
    location: 'Downtown',
    sportType: 'Basketball',
    submissionDate: '2024-01-15',
    image: 'https://example.com/city-sports.jpg'
  },
  {
    id: 2,
    name: 'Lakeside Tennis Club',
    location: 'Lakeside',
    sportType: 'Tennis',
    submissionDate: '2024-01-18',
    image: 'https://example.com/lakeside-tennis.jpg'
  },
  {
    id: 3,
    name: 'Mountain View Gym',
    location: 'Mountain View',
    sportType: 'Fitness',
    submissionDate: '2024-01-20',
    image: 'https://example.com/mountain-gym.jpg'
  }
];

const FacilityCard = ({ facility, onApprove, onReject }) => {
  const { isDark } = useTheme();
  const [comment, setComment] = useState('');

  return (
    <div className="p-4">
      <div className="flex items-stretch justify-between gap-4 rounded-xl">
        <div className="flex flex-[2_2_0px] flex-col gap-4">
          <div className="flex flex-col gap-1">
            <p className={isDark ? 'text-gray-400' : 'text-[#60808a]'} className="text-sm font-normal leading-normal">
              Submitted: {facility.submissionDate}
            </p>
            <p className={isDark ? 'text-white' : 'text-[#111618]'} className="text-base font-bold leading-tight">
              {facility.name}
            </p>
            <p className={isDark ? 'text-gray-400' : 'text-[#60808a]'} className="text-sm font-normal leading-normal">
              {facility.location}, {facility.sportType}
            </p>
          </div>
          <button className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-8 px-4 flex-row-reverse ${
            isDark ? 'bg-gray-800 text-white' : 'bg-[#f0f3f5] text-[#111618]'
          } text-sm font-medium leading-normal w-fit`}>
            View Details
          </button>
        </div>
        <div
          className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl flex-1"
          style={{ backgroundImage: `url(${facility.image})` }}
        />
      </div>

      <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
        <label className="flex flex-col min-w-40 flex-1">
          <textarea
            placeholder="Add a comment"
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
            onClick={() => onReject(facility.id, comment)}
            className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${
              isDark ? 'bg-gray-700 text-white' : 'bg-[#f0f3f5] text-[#111618]'
            } text-sm font-bold leading-normal tracking-[0.015em]`}
          >
            Reject
          </button>
          <button
            onClick={() => onApprove(facility.id, comment)}
            className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${
              isDark ? 'bg-blue-600 text-white' : 'bg-[#0db9f2] text-[#111618]'
            } text-sm font-bold leading-normal tracking-[0.015em]`}
          >
            Approve
          </button>
        </div>
      </div>
    </div>
  );
};

const FacilityApproval = () => {
  const { isDark } = useTheme();
  const [filters, setFilters] = useState({
    sportType: '',
    location: '',
    submissionDate: ''
  });
  const [searchQuery, setSearchQuery] = useState('');

  const handleApprove = (facilityId, comment) => {
    console.log('Approving facility:', facilityId, 'with comment:', comment);
    // Implement approval logic
  };

  const handleReject = (facilityId, comment) => {
    console.log('Rejecting facility:', facilityId, 'with comment:', comment);
    // Implement rejection logic
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <AdminLayout>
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
            <label className="flex flex-col min-w-40 h-12 w-full">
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
            Pending Facilities
          </h3>

          {mockFacilities.map(facility => (
            <FacilityCard
              key={facility.id}
              facility={facility}
              onApprove={handleApprove}
              onReject={handleReject}
            />
          ))}

          {/* Pagination */}
          <div className="flex items-center justify-center p-4">
            <button className={`flex items-center justify-center w-10 h-10 ${
              isDark ? 'text-white' : 'text-[#111618]'
            }`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
                <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
              </svg>
            </button>
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                className={`flex items-center justify-center w-10 h-10 rounded-full text-sm ${
                  page === 1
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
            <button className={`flex items-center justify-center w-10 h-10 ${
              isDark ? 'text-white' : 'text-[#111618]'
            }`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
                <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default FacilityApproval;
