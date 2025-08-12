import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import FacilityLayout from '../components/facility/FacilityLayout';

const FacilityManagement = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    sportType: '',
    operatingHours: ''
  });

  // Mock data - replace with actual data from your backend
  const courts = [
    {
      id: 1,
      name: 'Court 1',
      sportType: 'Tennis',
      pricePerHour: 20,
      operatingHours: '8 AM - 10 PM'
    },
    {
      id: 2,
      name: 'Court 2',
      sportType: 'Basketball',
      pricePerHour: 25,
      operatingHours: '9 AM - 11 PM'
    },
    {
      id: 3,
      name: 'Court 3',
      sportType: 'Badminton',
      pricePerHour: 15,
      operatingHours: '7 AM - 9 PM'
    },
    {
      id: 4,
      name: 'Court 4',
      sportType: 'Volleyball',
      pricePerHour: 20,
      operatingHours: '10 AM - 10 PM'
    },
    {
      id: 5,
      name: 'Court 5',
      sportType: 'Squash',
      pricePerHour: 18,
      operatingHours: '8 AM - 10 PM'
    }
  ];

  const handleAddCourt = () => {
    // Navigate to add court page
    navigate('/facility/add-court');
  };

  const handleEditCourt = (courtId) => {
    // Handle editing court
    console.log('Edit court:', courtId);
  };

  const handleDeleteCourt = (courtId) => {
    // Handle deleting court
    console.log('Delete court:', courtId);
  };

  return (
    <FacilityLayout>
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <p className={`tracking-light text-[32px] font-bold leading-tight min-w-72 ${
            isDark ? 'text-white' : 'text-[#101817]'
          }`}>
            Manage Courts
          </p>
          <button
            onClick={handleAddCourt}
            className={`flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 text-sm font-medium leading-normal transition-colors duration-200 ${
              isDark 
                ? 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]' 
                : 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]'
            }`}
          >
            <span className="truncate">Add Court</span>
          </button>
        </div>

        <div className="px-4 py-3">
          <label className="flex flex-col min-w-40 h-12 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div className={`flex border-none items-center justify-center pl-4 rounded-l-lg border-r-0 ${
                isDark 
                  ? 'bg-[#1f2e2c] text-[#9dbeb9]' 
                  : 'bg-[#eaf1f0] text-[#5c8a83]'
              }`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
                </svg>
              </div>
              <input
                placeholder="Search courts"
                className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-0 border-none focus:border-none h-full px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal transition-colors duration-200 ${
                  isDark 
                    ? 'bg-[#1f2e2c] text-white placeholder-[#9dbeb9]' 
                    : 'bg-[#eaf1f0] text-[#101817] placeholder-[#5c8a83]'
                }`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </label>
        </div>

        <div className="flex gap-3 p-3 flex-wrap pr-4">
          <button className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg pl-4 pr-2 transition-colors duration-200 ${
            isDark 
              ? 'bg-[#1f2e2c] text-[#9dbeb9] hover:bg-[#2b403d] hover:text-white' 
              : 'bg-[#eaf1f0] text-[#101817] hover:bg-[#d4e2e0]'
          }`}>
            <p className="text-sm font-medium leading-normal">Sport Type</p>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
              </svg>
            </div>
          </button>
          <button className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg pl-4 pr-2 transition-colors duration-200 ${
            isDark 
              ? 'bg-[#1f2e2c] text-[#9dbeb9] hover:bg-[#2b403d] hover:text-white' 
              : 'bg-[#eaf1f0] text-[#101817] hover:bg-[#d4e2e0]'
          }`}>
            <p className="text-sm font-medium leading-normal">Operating Hours</p>
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
              </svg>
            </div>
          </button>
        </div>

        <div className="px-4 py-3">
          <div className={`flex overflow-hidden rounded-lg border transition-colors duration-200 ${
            isDark 
              ? 'border-[#3d5c57] bg-[#1f2e2c]' 
              : 'border-[#d4e2e0] bg-[#f9fbfb]'
          }`}>
            <table className="flex-1">
              <thead>
                <tr className={isDark ? 'bg-[#1f2e2c]' : 'bg-[#f9fbfb]'}>
                  <th className={`px-4 py-3 text-left w-[400px] text-sm font-medium leading-normal ${
                    isDark ? 'text-white' : 'text-[#101817]'
                  }`}>
                    Court Name
                  </th>
                  <th className={`px-4 py-3 text-left w-[400px] text-sm font-medium leading-normal ${
                    isDark ? 'text-white' : 'text-[#101817]'
                  }`}>
                    Sport Type
                  </th>
                  <th className={`px-4 py-3 text-left w-[400px] text-sm font-medium leading-normal ${
                    isDark ? 'text-white' : 'text-[#101817]'
                  }`}>
                    Price per Hour
                  </th>
                  <th className={`px-4 py-3 text-left w-[400px] text-sm font-medium leading-normal ${
                    isDark ? 'text-white' : 'text-[#101817]'
                  }`}>
                    Operating Hours
                  </th>
                  <th className={`px-4 py-3 text-left w-60 text-sm font-medium leading-normal ${
                    isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                  }`}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {courts.map((court) => (
                  <tr key={court.id} className={`border-t transition-colors duration-200 ${
                    isDark ? 'border-t-[#3d5c57]' : 'border-t-[#d4e2e0]'
                  }`}>
                    <td className={`h-[72px] px-4 py-2 w-[400px] text-sm font-normal leading-normal ${
                      isDark ? 'text-white' : 'text-[#101817]'
                    }`}>
                      {court.name}
                    </td>
                    <td className={`h-[72px] px-4 py-2 w-[400px] text-sm font-normal leading-normal ${
                      isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                    }`}>
                      {court.sportType}
                    </td>
                    <td className={`h-[72px] px-4 py-2 w-[400px] text-sm font-normal leading-normal ${
                      isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                    }`}>
                      ${court.pricePerHour}
                    </td>
                    <td className={`h-[72px] px-4 py-2 w-[400px] text-sm font-normal leading-normal ${
                      isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                    }`}>
                      {court.operatingHours}
                    </td>
                    <td className={`h-[72px] px-4 py-2 w-60 text-sm font-bold leading-normal tracking-[0.015em] ${
                      isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                    }`}>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditCourt(court.id)}
                          className={`transition-colors duration-200 ${
                            isDark 
                              ? 'text-[#9dbeb9] hover:text-white' 
                              : 'text-[#5c8a83] hover:text-[#101817]'
                          }`}
                        >
                          Edit
                        </button>
                        <span className={isDark ? 'text-[#3d5c57]' : 'text-[#d4e2e0]'}>|</span>
                        <button
                          onClick={() => handleDeleteCourt(court.id)}
                          className={`transition-colors duration-200 ${
                            isDark 
                              ? 'text-[#9dbeb9] hover:text-white' 
                              : 'text-[#5c8a83] hover:text-[#101817]'
                          }`}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </FacilityLayout>
  );
};

export default FacilityManagement;