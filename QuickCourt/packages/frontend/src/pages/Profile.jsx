import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import ProfileLayout from '../components/profile/ProfileLayout';

const Profile = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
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
        <div className={`flex border-b px-4 gap-8 transition-colors duration-200 ${
          isDark ? 'border-[#3d5c57]' : 'border-[#d4e2e0]'
        }`}>
          <button
            className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 transition-colors duration-200 ${
              activeTab === 'all'
                ? 'border-b-[#67ccbd] text-[#67ccbd]'
                : isDark 
                  ? 'border-b-transparent text-[#9dbeb9] hover:text-white' 
                  : 'border-b-transparent text-[#5c8a83] hover:text-[#101817]'
            }`}
            onClick={() => setActiveTab('all')}
          >
            <p className="text-sm font-bold leading-normal tracking-[0.015em]">
              All Bookings
            </p>
          </button>
          <button
            className={`flex flex-col items-center justify-center border-b-[3px] pb-[13px] pt-4 transition-colors duration-200 ${
              activeTab === 'cancelled'
                ? 'border-b-[#67ccbd] text-[#67ccbd]'
                : isDark 
                  ? 'border-b-transparent text-[#9dbeb9] hover:text-white' 
                  : 'border-b-transparent text-[#5c8a83] hover:text-[#101817]'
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
            <div className={`flex border-none items-center justify-center pl-4 rounded-l-lg border-r-0 transition-colors duration-200 ${
              isDark 
                ? 'bg-[#1f2e2c] text-[#9dbeb9]' 
                : 'bg-[#eaf1f0] text-[#5c8a83]'
            }`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
              </svg>
            </div>
            <input
              placeholder="Search & Filter"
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

      <h3 className={`text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4 transition-colors duration-200 ${
        isDark ? 'text-white' : 'text-[#101817]'
      }`}>
        Upcoming Bookings
      </h3>

      {/* Example Booking Card */}
      <div className="p-4">
        <div className={`flex items-stretch justify-between gap-4 rounded-lg p-4 shadow-[0_0_4px_rgba(0,0,0,0.1)] transition-colors duration-200 ${
          isDark ? 'bg-[#1f2e2c]' : 'bg-[#f9fbfb]'
        }`}>
          <div className="flex flex-col gap-1 flex-[2_2_0px]">
            <p className={`text-sm font-normal leading-normal transition-colors duration-200 ${
              isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
            }`}>Upcoming</p>
            <p className={`text-base font-bold leading-tight transition-colors duration-200 ${
              isDark ? 'text-white' : 'text-[#101817]'
            }`}>Tennis Court 1</p>
            <p className={`text-sm font-normal leading-normal transition-colors duration-200 ${
              isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
            }`}>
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

      <h3 className={`text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4 transition-colors duration-200 ${
        isDark ? 'text-white' : 'text-[#101817]'
      }`}>
        Past Bookings
      </h3>

      {/* Example Past Booking Card */}
      <div className="p-4">
        <div className={`flex items-stretch justify-between gap-4 rounded-lg p-4 shadow-[0_0_4px_rgba(0,0,0,0.1)] transition-colors duration-200 ${
          isDark ? 'bg-[#1f2e2c]' : 'bg-[#f9fbfb]'
        }`}>
          <div className="flex flex-col gap-1 flex-[2_2_0px]">
            <p className={`text-sm font-normal leading-normal transition-colors duration-200 ${
              isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
            }`}>Completed</p>
            <p className={`text-base font-bold leading-tight transition-colors duration-200 ${
              isDark ? 'text-white' : 'text-[#101817]'
            }`}>Basketball Court 2</p>
            <p className={`text-sm font-normal leading-normal transition-colors duration-200 ${
              isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
            }`}>
              July 15, 2024, 2:00 PM - 3:00 PM
            </p>
          </div>
          <div
            className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg flex-1"
            style={{
              backgroundImage: `url("https://example.com/basketball-court.jpg")`
            }}
          />
        </div>
      </div>

      {/* Rating Section */}
      <div className="p-4">
        <div className={`flex items-center gap-4 p-4 rounded-lg transition-colors duration-200 ${
          isDark ? 'bg-[#1f2e2c]' : 'bg-[#f9fbfb]'
        }`}>
          <div className="flex flex-col gap-2">
            <p className={`text-base font-medium leading-normal transition-colors duration-200 ${
              isDark ? 'text-white' : 'text-[#101817]'
            }`}>Rate your experience</p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  className="text-[#67ccbd] hover:text-[#5c8a83] transition-colors duration-200"
                >
                  ★
                </button>
              ))}
            </div>
          </div>
          <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
            isDark 
              ? 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]' 
              : 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]'
          }`}>
            Submit Review
          </button>
        </div>
      </div>
    </ProfileLayout>
  );
};

export default Profile;