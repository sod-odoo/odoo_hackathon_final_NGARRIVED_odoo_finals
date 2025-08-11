import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FacilityLayout from '../components/facility/FacilityLayout';

const FacilityManagement = () => {
  const navigate = useNavigate();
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
    // Handle adding new court
    console.log('Add new court');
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
          <p className="text-[#101817] tracking-light text-[32px] font-bold leading-tight min-w-72">
            Manage Courts
          </p>
          <button
            onClick={handleAddCourt}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 bg-[#eaf1f0] text-[#101817] text-sm font-medium leading-normal"
          >
            <span className="truncate">Add Court</span>
          </button>
        </div>

        <div className="px-4 py-3">
          <label className="flex flex-col min-w-40 h-12 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div className="text-[#5c8a83] flex border-none bg-[#eaf1f0] items-center justify-center pl-4 rounded-l-lg border-r-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
                </svg>
              </div>
              <input
                placeholder="Search courts"
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#101817] focus:outline-0 focus:ring-0 border-none bg-[#eaf1f0] focus:border-none h-full placeholder:text-[#5c8a83] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </label>
        </div>

        <div className="flex gap-3 p-3 flex-wrap pr-4">
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#eaf1f0] pl-4 pr-2">
            <p className="text-[#101817] text-sm font-medium leading-normal">Sport Type</p>
            <div className="text-[#101817]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
              </svg>
            </div>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#eaf1f0] pl-4 pr-2">
            <p className="text-[#101817] text-sm font-medium leading-normal">Operating Hours</p>
            <div className="text-[#101817]">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
              </svg>
            </div>
          </button>
        </div>

        <div className="px-4 py-3">
          <div className="flex overflow-hidden rounded-lg border border-[#d4e2e0] bg-[#f9fbfb]">
            <table className="flex-1">
              <thead>
                <tr className="bg-[#f9fbfb]">
                  <th className="px-4 py-3 text-left text-[#101817] w-[400px] text-sm font-medium leading-normal">
                    Court Name
                  </th>
                  <th className="px-4 py-3 text-left text-[#101817] w-[400px] text-sm font-medium leading-normal">
                    Sport Type
                  </th>
                  <th className="px-4 py-3 text-left text-[#101817] w-[400px] text-sm font-medium leading-normal">
                    Price per Hour
                  </th>
                  <th className="px-4 py-3 text-left text-[#101817] w-[400px] text-sm font-medium leading-normal">
                    Operating Hours
                  </th>
                  <th className="px-4 py-3 text-left text-[#101817] w-60 text-[#5c8a83] text-sm font-medium leading-normal">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {courts.map((court) => (
                  <tr key={court.id} className="border-t border-t-[#d4e2e0]">
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#101817] text-sm font-normal leading-normal">
                      {court.name}
                    </td>
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#5c8a83] text-sm font-normal leading-normal">
                      {court.sportType}
                    </td>
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#5c8a83] text-sm font-normal leading-normal">
                      ${court.pricePerHour}
                    </td>
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#5c8a83] text-sm font-normal leading-normal">
                      {court.operatingHours}
                    </td>
                    <td className="h-[72px] px-4 py-2 w-60 text-[#5c8a83] text-sm font-bold leading-normal tracking-[0.015em]">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditCourt(court.id)}
                          className="text-[#5c8a83] hover:text-[#101817]"
                        >
                          Edit
                        </button>
                        <span>|</span>
                        <button
                          onClick={() => handleDeleteCourt(court.id)}
                          className="text-[#5c8a83] hover:text-[#101817]"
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