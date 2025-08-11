import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const Bookings = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('all');

  // Mock booking data - replace with actual data from your backend
  const bookings = [
    {
      id: 1,
      venue: 'Central Park Tennis Court 3',
      date: 'July 20, 2024',
      time: '10:00 AM - 11:00 AM',
      status: 'upcoming',
      price: 25
    },
    {
      id: 2,
      venue: 'Riverside Basketball Court 1',
      date: 'July 22, 2024',
      time: '6:00 PM - 7:00 PM',
      status: 'upcoming',
      price: 30
    },
    {
      id: 3,
      venue: 'Lakeside Volleyball Court 2',
      date: 'July 15, 2024',
      time: '4:00 PM - 5:00 PM',
      status: 'completed',
      price: 20
    },
    {
      id: 4,
      venue: 'Central Park Tennis Court 1',
      date: 'July 10, 2024',
      time: '9:00 AM - 10:00 AM',
      status: 'cancelled',
      price: 25
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming':
        return isDark 
          ? 'bg-[#1f2e2c] text-[#9dbeb9] border border-[#3d5c57]' 
          : 'bg-[#eaf1f0] text-[#5c8a83] border border-[#d4e2e0]';
      case 'completed':
        return 'bg-[#67ccbd] text-white';
      case 'cancelled':
        return isDark 
          ? 'bg-[#2d1f1f] text-[#ffb3b3] border border-[#5c3d3d]' 
          : 'bg-[#ffeaea] text-[#d32f2f] border border-[#ffcdd2]';
      default:
        return isDark 
          ? 'bg-[#1f2e2c] text-[#9dbeb9] border border-[#3d5c57]' 
          : 'bg-[#eaf1f0] text-[#5c8a83] border border-[#d4e2e0]';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'upcoming':
        return 'Upcoming';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  const filteredBookings = activeTab === 'all' 
    ? bookings 
    : bookings.filter(booking => booking.status === activeTab);

  return (
    <div className={`min-h-screen transition-colors duration-200 ${
      isDark ? 'bg-[#141f1d]' : 'bg-[#f9fbfb]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className={`text-3xl font-bold transition-colors duration-200 ${
            isDark ? 'text-white' : 'text-[#101817]'
          }`}>
            My Bookings
          </h1>
          <p className={`mt-2 text-lg transition-colors duration-200 ${
            isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
          }`}>
            Manage and view all your court bookings
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className={`border-b transition-colors duration-200 ${
            isDark ? 'border-[#3d5c57]' : 'border-[#d4e2e0]'
          }`}>
            <nav className="-mb-px flex space-x-8">
              {['all', 'upcoming', 'completed', 'cancelled'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab
                      ? 'border-[#67ccbd] text-[#67ccbd]'
                      : isDark 
                        ? 'border-transparent text-[#9dbeb9] hover:text-white hover:border-[#67ccbd]' 
                        : 'border-transparent text-[#5c8a83] hover:text-[#101817] hover:border-[#67ccbd]'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-4">
          {filteredBookings.length === 0 ? (
            <div className={`text-center py-12 transition-colors duration-200 ${
              isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
            }`}>
              <p className="text-lg">No {activeTab === 'all' ? '' : activeTab} bookings found.</p>
            </div>
          ) : (
            filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className={`p-6 rounded-lg shadow-sm transition-colors duration-200 ${
                  isDark ? 'bg-[#1f2e2c] border border-[#3d5c57]' : 'bg-white border border-[#d4e2e0]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className={`text-lg font-semibold transition-colors duration-200 ${
                      isDark ? 'text-white' : 'text-[#101817]'
                    }`}>
                      {booking.venue}
                    </h3>
                    <div className={`mt-2 space-y-1 transition-colors duration-200 ${
                      isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                    }`}>
                      <p className="text-sm">
                        <span className="font-medium">Date:</span> {booking.date}
                      </p>
                      <p className="text-sm">
                        <span className="font-medium">Time:</span> {booking.time}
                      </p>
                      <p className="text-sm">
                        <span className="font-medium">Price:</span> ${booking.price}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                      {getStatusLabel(booking.status)}
                    </span>
                    
                    {booking.status === 'upcoming' && (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => navigate(`/booking/${booking.id}`)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                            isDark 
                              ? 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]' 
                              : 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]'
                          }`}
                        >
                          Modify
                        </button>
                        <button
                          onClick={() => console.log('Cancel booking:', booking.id)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                            isDark 
                              ? 'bg-[#1f2e2c] text-white border border-[#3d5c57] hover:bg-[#2b403d]' 
                              : 'bg-[#eaf1f0] text-[#101817] hover:bg-[#d4e2e0]'
                          }`}
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                    
                    {booking.status === 'completed' && (
                      <button
                        onClick={() => console.log('Write review for:', booking.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                          isDark 
                            ? 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]' 
                            : 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]'
                        }`}
                      >
                        Write Review
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Bookings;
