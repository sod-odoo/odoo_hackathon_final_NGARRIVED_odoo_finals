import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import Calendar from '../../components/booking/Calendar';
import TimeSlotPicker from '../../components/booking/TimeSlotPicker';
import SportSelector from '../../components/booking/SportSelector';

const Booking = () => {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const { venueId } = useParams();

  // State for booking form
  const [bookingData, setBookingData] = useState({
    sport: '',
    date: null,
    startTime: '',
    duration: null,
    court: '',
    specialRequests: '',
    discountCode: ''
  });

  // Mock venue data - replace with API call
  const venueData = {
    name: 'Court Booking',
    address: '123 Court Street, Cityville, State 12345',
    rating: 4.5,
    reviewCount: 120,
    image: 'https://example.com/venue-image.jpg'
  };

  const handleContinue = () => {
    // Validate form data
    if (!bookingData.sport || !bookingData.date || !bookingData.startTime || !bookingData.duration || !bookingData.court) {
      // Show error message
      return;
    }

    // Navigate to confirmation page with booking data
    navigate('/booking/confirm', { state: { bookingData } });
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
          <div className="flex items-center gap-4">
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
          </div>

          <div className="flex flex-1 justify-end gap-8">
            <nav className="flex items-center gap-9">
              <Link to="/" className={`text-sm font-medium leading-normal ${isDark ? 'text-white' : 'text-[#101817]'}`}>Home</Link>
              <Link to="/venues" className={`text-sm font-medium leading-normal ${isDark ? 'text-white' : 'text-[#101817]'}`}>Venues</Link>
              <Link to="/bookings" className={`text-sm font-medium leading-normal ${isDark ? 'text-white' : 'text-[#101817]'}`}>Bookings</Link>
              <Link to="/profile" className={`text-sm font-medium leading-normal ${isDark ? 'text-white' : 'text-[#101817]'}`}>Profile</Link>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <div className="px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col w-[512px] max-w-[512px] py-5">
            {/* Breadcrumbs */}
            <div className="flex flex-wrap gap-2 p-4">
              <Link to="/venues" className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>
                Back to Venues
              </Link>
              <span className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>/</span>
              <span className={isDark ? 'text-white' : 'text-[#101817]'}>Venue Details</span>
            </div>

            {/* Venue Info */}
            <div className="p-4">
              <div className="flex flex-col items-stretch justify-start rounded-lg @xl:flex-row @xl:items-start">
                <div
                  className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg"
                  style={{ backgroundImage: `url(${venueData.image})` }}
                />
                <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-1 py-4 @xl:px-4">
                  <p className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>Venue Name</p>
                  <p className={`text-lg font-bold leading-tight tracking-[-0.015em] ${
                    isDark ? 'text-white' : 'text-[#101817]'
                  }`}>
                    {venueData.name}
                  </p>
                  <div className="flex items-end gap-3 justify-between">
                    <p className={isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}>
                      {venueData.address}
                    </p>
                    <button className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 ${
                      isDark ? 'bg-[#67ccbd] text-[#141f1d]' : 'bg-[#67ccbd] text-[#101817]'
                    } text-sm font-medium leading-normal`}>
                      {venueData.rating} ({venueData.reviewCount} reviews)
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="flex flex-col gap-4">
              {/* Sport Selection */}
              <div className="px-4 py-3">
                <SportSelector
                  selectedSport={bookingData.sport}
                  onSportSelect={(sport) => setBookingData(prev => ({ ...prev, sport }))}
                />
              </div>

              {/* Calendar */}
              <div className="flex flex-wrap items-center justify-center gap-6 p-4">
                <Calendar
                  selectedDate={bookingData.date}
                  onDateSelect={(date) => setBookingData(prev => ({ ...prev, date }))}
                  minDate={new Date()}
                />
              </div>

              {/* Time Slot Selection */}
              <div className="px-4 py-3">
                <TimeSlotPicker
                  selectedStartTime={bookingData.startTime}
                  selectedDuration={bookingData.duration}
                  onStartTimeSelect={(time) => setBookingData(prev => ({ ...prev, startTime: time }))}
                  onDurationSelect={(duration) => setBookingData(prev => ({ ...prev, duration }))}
                />
              </div>

              {/* Court Selection */}
              <div className="px-4 py-3">
                <label className="flex flex-col min-w-40 flex-1">
                  <span className={`text-sm font-medium mb-1 ${
                    isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                  }`}>
                    Court
                  </span>
                  <select
                    value={bookingData.court}
                    onChange={(e) => setBookingData(prev => ({ ...prev, court: e.target.value }))}
                    className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg ${
                      isDark
                        ? 'text-white border-[#3d5c57] bg-[#1f2e2c] focus:border-[#3d5c57] placeholder-[#9dbeb9]'
                        : 'text-[#101817] border-[#d4e2e0] bg-white focus:border-[#67ccbd] placeholder-[#5c8a83]'
                    } focus:outline-0 focus:ring-0 h-14 p-[15px] text-base font-normal leading-normal`}
                  >
                    <option value="">Select Court</option>
                    <option value="court1">Court 1</option>
                    <option value="court2">Court 2</option>
                    <option value="court3">Court 3</option>
                  </select>
                </label>
              </div>

              {/* Special Requests */}
              <div className="px-4 py-3">
                <label className="flex flex-col min-w-40 flex-1">
                  <span className={`text-sm font-medium mb-1 ${
                    isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                  }`}>
                    Special Requests
                  </span>
                  <textarea
                    value={bookingData.specialRequests}
                    onChange={(e) => setBookingData(prev => ({ ...prev, specialRequests: e.target.value }))}
                    placeholder="Special Requests (e.g., Need extra shuttlecocks)"
                    className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg ${
                      isDark
                        ? 'text-white border-[#3d5c57] bg-[#1f2e2c] focus:border-[#3d5c57] placeholder-[#9dbeb9]'
                        : 'text-[#101817] border-[#d4e2e0] bg-white focus:border-[#67ccbd] placeholder-[#5c8a83]'
                    } focus:outline-0 focus:ring-0 min-h-36 p-[15px] text-base font-normal leading-normal`}
                  />
                </label>
              </div>

              {/* Discount Code */}
              <div className="px-4 py-3">
                <label className="flex flex-col min-w-40 flex-1">
                  <span className={`text-sm font-medium mb-1 ${
                    isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                  }`}>
                    Discount Code
                  </span>
                  <div className="flex gap-2">
                    <input
                      value={bookingData.discountCode}
                      onChange={(e) => setBookingData(prev => ({ ...prev, discountCode: e.target.value }))}
                      placeholder="Enter discount code"
                      className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg ${
                        isDark
                          ? 'text-white border-[#3d5c57] bg-[#1f2e2c] focus:border-[#3d5c57] placeholder-[#9dbeb9]'
                          : 'text-[#101817] border-[#d4e2e0] bg-white focus:border-[#67ccbd] placeholder-[#5c8a83]'
                      } focus:outline-0 focus:ring-0 h-14 p-[15px] text-base font-normal leading-normal`}
                    />
                    <button className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-4 ${
                      isDark ? 'bg-[#2b403d] text-white' : 'bg-[#eaf1f0] text-[#101817]'
                    } text-sm font-bold leading-normal tracking-[0.015em]`}>
                      Apply
                    </button>
                  </div>
                </label>
              </div>

              {/* Additional Information */}
              <div className="px-4">
                <Link to="/cancellation-policy" className={`text-sm underline ${
                  isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                }`}>
                  Cancellation policy applies
                </Link>
              </div>
              <div className="px-4">
                <Link to="/rules" className={`text-sm underline ${
                  isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                }`}>
                  View Rules & Equipment Provided
                </Link>
              </div>
              <div className="px-4">
                <Link to="/photos" className={`text-sm underline ${
                  isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                }`}>
                  View Court Photos
                </Link>
              </div>

              {/* Continue Button */}
              <div className="px-4 py-3">
                <button
                  onClick={handleContinue}
                  className={`flex min-w-[84px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 ${
                    isDark ? 'bg-[#67ccbd] text-[#141f1d]' : 'bg-[#67ccbd] text-[#101817]'
                  } text-base font-bold leading-normal tracking-[0.015em]`}
                >
                  Continue to Payment
                </button>
              </div>

              {/* Trust Indicators */}
              <p className={`text-sm text-center ${isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'}`}>
                Secure Payment · Verified Facility · 24/7 Support
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
