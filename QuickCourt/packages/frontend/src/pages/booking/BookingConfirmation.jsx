import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';

const BookingConfirmation = () => {
  const { isDark } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingData } = location.state || {};

  // If no booking data is present, redirect to booking page
  if (!bookingData) {
    navigate('/booking');
    return null;
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (time) => {
    return time; // Add proper time formatting if needed
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return hours > 0
      ? remainingMinutes > 0
        ? `${hours}h ${remainingMinutes}m`
        : `${hours}h`
      : `${minutes}m`;
  };

  return (
    <div className={`relative flex size-full min-h-screen flex-col ${
      isDark ? 'bg-[#141f1d]' : 'bg-[#f9fbfb]'
    }`}>
      <div className="layout-container flex h-full grow flex-col">
        {/* Header */}
        <header className={`flex items-center justify-between whitespace-nowrap border-b border-solid ${
          isDark ? 'border-b-[#2b403d]' : 'border-b-[#eaf1f0]'
        } px-10 py-3`}>
          <Link to="/" className={`flex items-center gap-4 ${isDark ? 'text-white' : 'text-[#101817]'}`}>
            <div className="size-4">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">QuickCourt</h2>
          </Link>
        </header>

        {/* Main Content */}
        <div className="px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col w-[512px] max-w-[512px] py-5">
            {/* Success Message */}
            <div className="flex flex-col items-center gap-4 p-8 text-center">
              <div className={`rounded-full p-4 ${
                isDark ? 'bg-[#2b403d]' : 'bg-[#eaf1f0]'
              }`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 256 256" className={
                  isDark ? 'text-[#67ccbd]' : 'text-[#67ccbd]'
                }>
                  <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z" />
                </svg>
              </div>
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-[#101817]'}`}>
                Booking Confirmed!
              </h1>
              <p className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>
                Your court has been successfully booked. Check your email for confirmation details.
              </p>
            </div>

            {/* Booking Details */}
            <div className={`rounded-lg p-6 ${
              isDark ? 'bg-[#1f2e2c] border border-[#3d5c57]' : 'bg-white border border-[#d4e2e0]'
            }`}>
              <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#101817]'}`}>
                Booking Details
              </h2>
              
              <div className="flex flex-col gap-4">
                <div className="flex justify-between">
                  <span className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>Sport</span>
                  <span className={isDark ? 'text-white' : 'text-[#101817]'}>
                    {bookingData.sport}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>Date</span>
                  <span className={isDark ? 'text-white' : 'text-[#101817]'}>
                    {formatDate(bookingData.date)}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>Time</span>
                  <span className={isDark ? 'text-white' : 'text-[#101817]'}>
                    {formatTime(bookingData.startTime)}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>Duration</span>
                  <span className={isDark ? 'text-white' : 'text-[#101817]'}>
                    {formatDuration(bookingData.duration)}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>Court</span>
                  <span className={isDark ? 'text-white' : 'text-[#101817]'}>
                    {bookingData.court}
                  </span>
                </div>

                {bookingData.specialRequests && (
                  <div className="flex flex-col gap-2">
                    <span className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>Special Requests</span>
                    <span className={isDark ? 'text-white' : 'text-[#101817]'}>
                      {bookingData.specialRequests}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4 mt-8">
              <Link
                to="/bookings"
                className={`flex items-center justify-center rounded-lg h-12 px-5 ${
                  isDark ? 'bg-[#67ccbd] text-[#141f1d]' : 'bg-[#67ccbd] text-[#101817]'
                } text-base font-bold leading-normal tracking-[0.015em]`}
              >
                View My Bookings
              </Link>
              
              <Link
                to="/"
                className={`flex items-center justify-center rounded-lg h-12 px-5 ${
                  isDark ? 'bg-[#2b403d] text-white' : 'bg-[#eaf1f0] text-[#101817]'
                } text-base font-bold leading-normal tracking-[0.015em]`}
              >
                Return to Home
              </Link>
            </div>

            {/* Additional Information */}
            <div className="mt-8 text-center">
              <p className={`text-sm ${isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}`}>
                Need help? <Link to="/support" className="underline">Contact support</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
