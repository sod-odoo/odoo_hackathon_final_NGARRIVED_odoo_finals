import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const VenueDetails = () => {
  const { isDark } = useTheme();
  const { id } = useParams();
  const navigate = useNavigate();
  const [venue, setVenue] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // TODO: Replace with actual API call to fetch venue data
    // const fetchVenue = async () => {
    //   try {
    //     const response = await fetch(`/api/venues/${id}`);
    //     const venueData = await response.json();
    //     setVenue(venueData);
    //     if (venueData.courts && venueData.courts.length > 0) {
    //       setSelectedCourt(venueData.courts[0]);
    //     }
    //   } catch (error) {
    //     console.error('Failed to fetch venue:', error);
    //   }
    // };
    // fetchVenue();
    
    // Placeholder: Set venue to null for now
    setVenue(null);
  }, [id]);

  if (!venue) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className="relative mb-6">
            {/* Court/venue themed loading animation */}
            <div className="w-20 h-20 border-4 border-gray-200 dark:border-gray-700 rounded-lg mx-auto"></div>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-20 h-20 border-4 border-primary border-t-transparent border-r-transparent rounded-lg animate-spin"></div>
            <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-18 h-18 border-2 border-secondary border-b-transparent border-l-transparent rounded-lg animate-spin" style={{ animationDirection: 'reverse', animationDuration: '2s' }}></div>
            {/* Court icon */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <svg className="w-6 h-6 text-primary animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
          </div>
          <div className="space-y-3">
            <p className={`text-xl font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
              Loading venue details...
            </p>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Fetching court information, amenities, and availability
            </p>
            {/* Skeleton loading bars */}
            <div className="space-y-2 mt-6">
              <div className={`h-2 rounded-full animate-pulse ${isDark ? 'bg-gray-700' : 'bg-gray-300'} mx-auto`} style={{ width: '60%' }}></div>
              <div className={`h-2 rounded-full animate-pulse ${isDark ? 'bg-gray-700' : 'bg-gray-300'} mx-auto`} style={{ width: '80%' }}></div>
              <div className={`h-2 rounded-full animate-pulse ${isDark ? 'bg-gray-700' : 'bg-gray-300'} mx-auto`} style={{ width: '40%' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mock data for enhanced features
  const venue_images = [
    'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
  ];

  const timeSlots = [
    '6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
    '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM'
  ];

  const reviews = [
    {
      id: 1,
      user: 'John Smith',
      rating: 5,
      date: '2024-01-15',
      comment: 'Excellent facilities and very clean courts. Great experience overall!',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    },
    {
      id: 2,
      user: 'Sarah Johnson',
      rating: 4,
      date: '2024-01-10',
      comment: 'Good courts and amenities. Parking could be better but overall satisfied.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    },
    {
      id: 3,
      user: 'Mike Davis',
      rating: 5,
      date: '2024-01-08',
      comment: 'Perfect venue for badminton. Professional setup and friendly staff.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    }
  ];

  const handleBookNow = () => {
    if (selectedCourt && selectedTimeSlot) {
      navigate(`/booking/${venue.id}?court=${selectedCourt.id}&date=${selectedDate}&time=${selectedTimeSlot}`);
    } else {
      // Show error message to user
      if (!selectedCourt) {
        alert('Please select a court first');
      } else if (!selectedTimeSlot) {
        alert('Please select a time slot first');
      } else {
        alert('Please select both a court and time slot');
      }
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`w-4 h-4 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  const ImageGallery = () => (
    <div className="space-y-4">
      <div className="aspect-video rounded-xl overflow-hidden">
        <img
          src={venue_images[selectedImageIndex]}
          alt={venue.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="grid grid-cols-4 gap-2">
        {venue_images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImageIndex(index)}
            className={`aspect-video rounded-lg overflow-hidden border-2 transition-all ${
              selectedImageIndex === index
                ? 'border-primary'
                : 'border-transparent opacity-70 hover:opacity-100'
            }`}
          >
            <img src={image} alt={`Gallery ${index + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );

  const OverviewTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className={`text-xl font-bold mb-3 transition-colors duration-200 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          About this venue
        </h3>
        <p className={`leading-relaxed transition-colors duration-200 ${
          isDark ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {venue.name} is a premier sports facility offering top-notch courts and amenities. 
          We provide a professional environment for both casual players and serious athletes. 
          Our facility features modern equipment, clean facilities, and excellent customer service.
        </p>
      </div>

      <div>
        <h3 className={`text-xl font-bold mb-3 transition-colors duration-200 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Amenities
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {venue.amenities?.map((amenity, index) => (
            <div key={index} className={`flex items-center space-x-2 p-3 rounded-lg transition-colors duration-200 ${
              isDark ? 'bg-[#1f2e2c]' : 'bg-[#eaf1f0]'
            }`}>
              <svg className="w-5 h-5 text-[#67ccbd]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className={`text-sm transition-colors duration-200 ${
                isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
              }`}>
                {amenity}
              </span>
            </div>
          )) || [
            'Air Conditioning', 'Parking', 'Changing Rooms', 'Equipment Rental',
            'Refreshments', 'WiFi', 'Professional Lighting', 'Sound System'
          ].map((amenity, index) => (
            <div key={index} className={`flex items-center space-x-2 p-3 rounded-lg transition-colors duration-200 ${
              isDark ? 'bg-[#1f2e2c]' : 'bg-[#eaf1f0]'
            }`}>
              <svg className="w-5 h-5 text-[#67ccbd]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className={`text-sm transition-colors duration-200 ${
                isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
              }`}>
                {amenity}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className={`text-xl font-bold mb-3 transition-colors duration-200 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Sports Available
        </h3>
        <div className="flex flex-wrap gap-2">
          {venue.sports?.map((sport, index) => (
            <span key={index} className="bg-[#67ccbd] text-white px-3 py-1 rounded-full text-sm">
              {sport}
            </span>
          )) || venue.sport && (
            <span className="bg-[#67ccbd] text-white px-3 py-1 rounded-full text-sm">
              {venue.sport}
            </span>
          )}
        </div>
      </div>
    </div>
  );

  const ReviewsTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className={`text-xl font-bold transition-colors duration-200 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Reviews ({reviews.length})
        </h3>
        <div className="flex items-center space-x-2">
          <div className="flex">{renderStars(venue.rating || 4.5)}</div>
          <span className={`font-medium transition-colors duration-200 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            {venue.rating || 4.5}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className={`p-4 rounded-lg border transition-colors duration-200 ${
            isDark ? 'bg-[#1f2e2c] border-[#3d5c57]' : 'bg-white border-[#d4e2e0]'
          }`}>
            <div className="flex items-start space-x-3">
              <img
                src={review.avatar}
                alt={review.user}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className={`font-medium transition-colors duration-200 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {review.user}
                  </h4>
                  <span className={`text-sm transition-colors duration-200 ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    {new Date(review.date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center mb-2">
                  {renderStars(review.rating)}
                </div>
                <p className={`text-sm transition-colors duration-200 ${
                  isDark ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {review.comment}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className={`w-full py-3 px-4 rounded-lg border font-medium transition-colors duration-200 ${
        isDark 
          ? 'bg-[#1f2e2c] border-[#3d5c57] text-white hover:bg-[#2b403d]' 
          : 'bg-[#eaf1f0] border-[#d4e2e0] text-[#101817] hover:bg-[#d4e2e0]'
      }`}>
        View All Reviews
      </button>
    </div>
  );

  const BookingTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className={`text-xl font-bold mb-4 transition-colors duration-200 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Select Date
        </h3>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          min={new Date().toISOString().split('T')[0]}
          className={`w-full p-3 rounded-lg border transition-colors duration-200 ${
            isDark 
              ? 'bg-[#1f2e2c] border-[#3d5c57] text-white' 
              : 'bg-white border-[#d4e2e0] text-[#101817]'
          } focus:ring-2 focus:ring-[#67ccbd] focus:border-transparent`}
        />
      </div>

      {venue.courts && (
        <div>
          <h3 className={`text-xl font-bold mb-4 transition-colors duration-200 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Select Court
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {venue.courts.map((court) => (
              <button
                key={court.id}
                onClick={() => setSelectedCourt(court)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  selectedCourt?.id === court.id
                    ? 'border-[#67ccbd] bg-[#67ccbd]/10'
                    : isDark
                      ? 'border-[#3d5c57] bg-[#1f2e2c] hover:border-[#4b7570]'
                      : 'border-[#d4e2e0] bg-white hover:border-[#9dbeb9]'
                }`}
              >
                <h4 className={`font-medium transition-colors duration-200 ${
                  isDark ? 'text-white' : 'text-[#101817]'
                }`}>
                  {court.name}
                </h4>
                <p className={`text-sm transition-colors duration-200 ${
                  isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                }`}>
                  ₹{court.price}/hour • {court.sport}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className={`text-xl font-bold mb-4 transition-colors duration-200 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          Available Time Slots
        </h3>
        <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
          {timeSlots.map((slot) => {
            const isAvailable = Math.random() > 0.3; // Mock availability
            return (
              <button
                key={slot}
                onClick={() => isAvailable && setSelectedTimeSlot(slot)}
                disabled={!isAvailable}
                className={`p-3 rounded-lg text-sm font-medium transition-all ${
                  selectedTimeSlot === slot
                    ? 'bg-[#67ccbd] text-white'
                    : isAvailable
                      ? isDark
                        ? 'bg-[#1f2e2c] text-[#9dbeb9] hover:bg-[#2b403d]'
                        : 'bg-[#eaf1f0] text-[#5c8a83] hover:bg-[#d4e2e0]'
                      : 'bg-[#d4e2e0] text-[#9dbeb9] cursor-not-allowed'
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      {selectedCourt && selectedTimeSlot && (
        <div className={`p-4 rounded-lg border transition-colors duration-200 ${
          isDark ? 'bg-[#1f2e2c] border-[#3d5c57]' : 'bg-[#eaf1f0] border-[#d4e2e0]'
        }`}>
          <h4 className={`font-medium mb-2 transition-colors duration-200 ${
            isDark ? 'text-white' : 'text-[#101817]'
          }`}>
            Booking Summary
          </h4>
          <div className={`space-y-1 text-sm transition-colors duration-200 ${
            isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
          }`}>
            <p>Court: {selectedCourt.name}</p>
            <p>Date: {new Date(selectedDate).toLocaleDateString()}</p>
            <p>Time: {selectedTimeSlot}</p>
            <p className="font-medium text-lg text-[#67ccbd]">
              Total: ₹{selectedCourt.price}
            </p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className={`min-h-screen transition-colors duration-200 ${
      isDark ? 'bg-[#141f1d]' : 'bg-[#f9fbfb]'
    } py-8`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <nav className="flex space-x-2 text-sm">
            <Link to="/venues" className="text-[#67ccbd] hover:underline">Venues</Link>
            <span className={`transition-colors duration-200 ${
              isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
            }`}>/</span>
            <span className={`transition-colors duration-200 ${
              isDark ? 'text-white' : 'text-[#101817]'
            }`}>{venue.name}</span>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <ImageGallery />

            {/* Venue Header */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className={`text-3xl font-bold mb-2 transition-colors duration-200 ${
                    isDark ? 'text-white' : 'text-[#101817]'
                  }`}>
                    {venue.name}
                  </h1>
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="flex items-center space-x-1">
                      <svg className={`w-5 h-5 transition-colors duration-200 ${
                        isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                      }`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span className={`text-sm transition-colors duration-200 ${
                        isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                      }`}>
                        {venue.location}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {renderStars(venue.rating || 4.5)}
                      <span className={`text-sm transition-colors duration-200 ${
                        isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                      }`}>
                        ({venue.reviews || '127'} reviews)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-[#67ccbd]">
                    ₹{venue.price || venue.courts?.[0]?.price || '300'}
                  </div>
                  <div className={`text-sm transition-colors duration-200 ${
                    isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                  }`}>
                    per hour
                  </div>
                </div>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className={`border-b transition-colors duration-200 ${
              isDark ? 'border-[#3d5c57]' : 'border-[#d4e2e0]'
            }`}>
              <nav className="flex space-x-8">
                {[
                  { id: 'overview', label: 'Overview' },
                  { id: 'reviews', label: 'Reviews' },
                  { id: 'booking', label: 'Book Now' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                      activeTab === tab.id
                        ? 'border-[#67ccbd] text-[#67ccbd]'
                        : 'border-transparent hover:border-[#9dbeb9]'
                    } ${isDark ? 'text-[#9dbeb9] hover:text-white' : 'text-[#5c8a83] hover:text-[#101817]'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div>
              {activeTab === 'overview' && <OverviewTab />}
              {activeTab === 'reviews' && <ReviewsTab />}
              {activeTab === 'booking' && <BookingTab />}
            </div>
          </div>

          {/* Right Column - Booking Widget */}
          <div className="lg:col-span-1">
            <div className={`sticky top-8 p-6 rounded-xl border shadow-lg transition-colors duration-200 ${
              isDark ? 'bg-[#1f2e2c] border-[#3d5c57]' : 'bg-white border-[#d4e2e0]'
            }`}>
              <h3 className={`text-lg font-bold mb-4 transition-colors duration-200 ${
                isDark ? 'text-white' : 'text-[#101817]'
              }`}>
                Quick Booking
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 transition-colors duration-200 ${
                    isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                  }`}>
                    Select Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full p-3 rounded-lg border transition-colors duration-200 ${
                      isDark 
                        ? 'bg-[#1f2e2c] border-[#3d5c57] text-white' 
                        : 'bg-white border-[#d4e2e0] text-[#101817]'
                    } focus:ring-2 focus:ring-[#67ccbd] focus:border-transparent`}
                  />
                </div>

                {venue.courts && selectedCourt && (
                  <div>
                    <label className={`block text-sm font-medium mb-2 transition-colors duration-200 ${
                      isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                    }`}>
                      Selected Court
                    </label>
                    <div className={`p-3 rounded-lg border transition-colors duration-200 ${
                      isDark ? 'bg-[#1f2e2c] border-[#3d5c57]' : 'bg-[#eaf1f0] border-[#d4e2e0]'
                    }`}>
                      <div className={`font-medium transition-colors duration-200 ${
                        isDark ? 'text-white' : 'text-[#101817]'
                      }`}>
                        {selectedCourt.name}
                      </div>
                      <div className={`text-sm transition-colors duration-200 ${
                        isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                      }`}>
                        ₹{selectedCourt.price}/hour
                      </div>
                    </div>
                  </div>
                )}

                {selectedTimeSlot && (
                  <div>
                    <label className={`block text-sm font-medium mb-2 transition-colors duration-200 ${
                      isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                    }`}>
                      Selected Time
                    </label>
                    <div className={`p-3 rounded-lg border transition-colors duration-200 ${
                      isDark ? 'bg-[#1f2e2c] border-[#3d5c57]' : 'bg-[#eaf1f0] border-[#d4e2e0]'
                    }`}>
                      <div className={`font-medium transition-colors duration-200 ${
                        isDark ? 'text-white' : 'text-[#101817]'
                      }`}>
                        {selectedTimeSlot}
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleBookNow}
                  disabled={!selectedCourt || !selectedTimeSlot}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-all ${
                    selectedCourt && selectedTimeSlot
                      ? 'bg-[#67ccbd] text-white hover:bg-[#5bb3a4]'
                      : 'bg-[#d4e2e0] text-[#9dbeb9] cursor-not-allowed'
                  }`}
                >
                  {selectedCourt && selectedTimeSlot ? 'Book Now' : 'Select Court & Time'}
                </button>

                <div className={`pt-4 border-t transition-colors duration-200 ${
                  isDark ? 'border-[#3d5c57]' : 'border-[#d4e2e0]'
                }`}>
                  <div className="flex items-center justify-between text-sm">
                    <span className={`transition-colors duration-200 ${
                      isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                    }`}>
                      Total
                    </span>
                    <span className={`font-bold text-lg transition-colors duration-200 ${
                      isDark ? 'text-white' : 'text-[#101817]'
                    }`}>
                      ₹{selectedCourt?.price || venue.price || '300'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className={`mt-6 p-6 rounded-xl border transition-colors duration-200 ${
              isDark ? 'bg-[#1f2e2c] border-[#3d5c57]' : 'bg-white border-[#d4e2e0]'
            }`}>
              <h3 className={`text-lg font-bold mb-4 transition-colors duration-200 ${
                isDark ? 'text-white' : 'text-[#101817]'
              }`}>
                Contact Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-[#67ccbd]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <span className={`text-sm transition-colors duration-200 ${
                    isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                  }`}>
                    +91 98765 43210
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-[#67ccbd]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span className={`text-sm transition-colors duration-200 ${
                    isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                  }`}>
                    info@{venue.name.toLowerCase().replace(/\s+/g, '')}.com
                  </span>
                </div>
                <div className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-[#67ccbd] mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span className={`text-sm transition-colors duration-200 ${
                    isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                  }`}>
                    {venue.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VenueDetails;
