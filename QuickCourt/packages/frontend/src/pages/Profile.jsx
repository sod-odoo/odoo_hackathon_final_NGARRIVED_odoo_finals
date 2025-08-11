import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileLayout from '../components/profile/ProfileLayout';

const Profile = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  // Mock user data - replace with actual user data from your auth context
  const user = {
    name: 'Sophia Clark',
    contact: '+1-555-123-4567 sophia.clark@email.com',
    avatar: 'https://example.com/avatar.jpg',
    completionPercentage: 75
  };

  const handleEditProfile = () => {
    navigate('/edit-profile');
  };

  const handleBookingAction = (bookingId, action) => {
    // Handle booking actions (cancel, review, etc.)
    console.log(`Booking ${bookingId} action: ${action}`);
  };

  return (
    <ProfileLayout
      user={user}
      onEditProfile={handleEditProfile}
      completionPercentage={user.completionPercentage}
    >
      <div className="pb-3">
        <div className="flex border-b border-[#d4e2e0] px-4 gap-8">
          <button
            className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 ${
              activeTab === 'all'
                ? 'border-b-[#67ccbd] text-[#101817]'
                : 'border-b-transparent text-[#5c8a83]'
            }`}
            onClick={() => setActiveTab('all')}
          >
            <p className="text-sm font-bold leading-normal tracking-[0.015em]">
              All Bookings
            </p>
          </button>
          <button
            className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 ${
              activeTab === 'cancelled'
                ? 'border-b-[#67ccbd] text-[#101817]'
                : 'border-b-transparent text-[#5c8a83]'
            }`}
            onClick={() => setActiveTab('cancelled')}
          >
            <p className="text-sm font-bold leading-normal tracking-[0.015em]">
              Cancelled
            </p>
          </button>
        </div>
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
              placeholder="Search & Filter"
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#101817] focus:outline-0 focus:ring-0 border-none bg-[#eaf1f0] focus:border-none h-full placeholder:text-[#5c8a83] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </label>
      </div>

      <h3 className="text-[#101817] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">
        Upcoming Bookings
      </h3>

      {/* Example Booking Card */}
      <div className="p-4">
        <div className="flex items-stretch justify-between gap-4 rounded-lg bg-[#f9fbfb] p-4 shadow-[0_0_4px_rgba(0,0,0,0.1)]">
          <div className="flex flex-col gap-1 flex-[2_2_0px]">
            <p className="text-[#5c8a83] text-sm font-normal leading-normal">Upcoming</p>
            <p className="text-[#101817] text-base font-bold leading-tight">Tennis Court 1</p>
            <p className="text-[#5c8a83] text-sm font-normal leading-normal">
              July 20, 2024, 10:00 AM - 11:00 AM
            </p>
          </div>
          <div
            className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg flex-1"
            style={{
              backgroundImage: `url("https://example.com/tennis-court.jpg")`
            }}
          />
        </div>
      </div>

      <h3 className="text-[#101817] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">
        All Bookings
      </h3>

      {/* Past Booking Cards */}
      {[1, 2, 3].map((i) => (
        <div className="p-4" key={i}>
          <div className="flex items-stretch justify-between gap-4 rounded-lg bg-[#f9fbfb] p-4 shadow-[0_0_4px_rgba(0,0,0,0.1)]">
            <div className="flex flex-[2_2_0px] flex-col gap-4">
              <div className="flex flex-col gap-1">
                <p className="text-[#101817] text-base font-bold leading-tight">
                  Tennis Court {i + 1}
                </p>
                <p className="text-[#5c8a83] text-sm font-normal leading-normal">
                  July {15 - i * 5}, 2024, {2 + i * 2}:00 PM - {3 + i * 2}:00 PM
                </p>
              </div>
              <button
                onClick={() => handleBookingAction(i, i === 1 ? 'cancel' : 'review')}
                className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 flex-row-reverse bg-[#eaf1f0] text-[#101817] text-sm font-medium leading-normal w-fit"
              >
                <span className="truncate">
                  {i === 1 ? 'Cancel Booking' : 'Write Review'}
                </span>
              </button>
            </div>
            <div
              className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg flex-1"
              style={{
                backgroundImage: `url("https://example.com/tennis-court-${i + 1}.jpg")`
              }}
            />
          </div>
        </div>
      ))}
    </ProfileLayout>
  );
};

export default Profile;