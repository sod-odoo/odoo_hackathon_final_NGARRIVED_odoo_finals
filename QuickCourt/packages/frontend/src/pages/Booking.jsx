import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const Booking = () => {
  const { isDark } = useTheme();
  const { venueId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // State
  const [venue, setVenue] = useState(null);
  const [selectedDate, setSelectedDate] = useState(searchParams.get('date') || new Date().toISOString().split('T')[0]);
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(searchParams.get('time') || null);
  const [duration, setDuration] = useState(1);
  const [currentStep, setCurrentStep] = useState(1);
  const [playerDetails, setPlayerDetails] = useState({
    name: '',
    email: '',
    phone: '',
    players: 1
  });

  useEffect(() => {
    if (venueId) {
      // TODO: Replace with actual API call to fetch venue data
      // const fetchVenue = async () => {
      //   try {
      //     const response = await fetch(`/api/venues/${venueId}`);
      //     const venueData = await response.json();
      //     setVenue(venueData);
      //     const courtId = searchParams.get('court');
      //     if (courtId && venueData.courts) {
      //       const court = venueData.courts.find(c => c.id === parseInt(courtId));
      //       if (court) setSelectedCourt(court);
      //     } else if (venueData.courts && venueData.courts.length > 0) {
      //       setSelectedCourt(venueData.courts[0]);
      //     }
      //   } catch (error) {
      //     console.error('Failed to fetch venue:', error);
      //   }
      // };
      // fetchVenue();
      
      // Placeholder: Set venue to null for now
      setVenue(null);
    }
  }, [venueId, searchParams]);

  const timeSlots = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00', '21:00', '22:00'
  ];

  const getSlotAvailability = (timeSlot) => {
    const unavailableSlots = ['09:00', '14:00', '18:00'];
    return !unavailableSlots.includes(timeSlot);
  };

  const handleBookingSubmit = () => {
    const bookingId = 'QC' + Math.random().toString(36).substr(2, 9).toUpperCase();
    navigate(`/booking-confirmation/${bookingId}`);
  };

  const calculateTotal = () => {
    if (!selectedCourt) return 0;
    const basePrice = selectedCourt.price || 300;
    return basePrice * duration;
  };

  if (!venue) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className="relative mb-6">
            {/* Enhanced loading spinner */}
            <div className="w-16 h-16 border-4 border-gray-200 dark:border-gray-700 rounded-full mx-auto"></div>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-12 border-2 border-secondary border-b-transparent rounded-full animate-spin" style={{ animationDirection: 'reverse' }}></div>
          </div>
          <div className="space-y-2">
            <p className={`text-lg font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Loading booking details...
            </p>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Preparing venue information and availability
            </p>
          </div>
          {/* Loading progress dots */}
          <div className="flex justify-center space-x-1 mt-4">
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    );
  }

  const StepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((step) => (
        <React.Fragment key={step}>
          <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
            currentStep >= step
              ? 'bg-primary border-primary text-white'
              : isDark
                ? 'border-gray-600 text-gray-400'
                : 'border-gray-300 text-gray-500'
          }`}>
            {currentStep > step ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            ) : (
              step
            )}
          </div>
          {step < 3 && (
            <div className={`w-16 h-0.5 ${
              currentStep > step
                ? 'bg-primary'
                : isDark
                  ? 'bg-gray-600'
                  : 'bg-gray-300'
            }`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  const StepOne = () => (
    <div className="space-y-8">
      <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
        Select Date & Time
      </h2>

      {/* Date Selection */}
      <div>
        <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Select Date
        </label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          min={new Date().toISOString().split('T')[0]}
          className={`w-full p-3 rounded-lg border ${
            isDark 
              ? 'bg-gray-800 border-gray-700 text-white' 
              : 'bg-white border-gray-300 text-gray-900'
          } focus:ring-2 focus:ring-primary focus:border-transparent`}
        />
      </div>

      {/* Court Selection */}
      {venue.courts && (
        <div>
          <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Select Court
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {venue.courts.map((court) => (
              <button
                key={court.id}
                onClick={() => setSelectedCourt(court)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  selectedCourt?.id === court.id
                    ? 'border-primary bg-primary/10'
                    : isDark
                      ? 'border-gray-700 bg-gray-800 hover:border-gray-600'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {court.name}
                </h4>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  ₹{court.price}/hour • {court.sport}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Time Slot Selection */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Available Time Slots
        </h3>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {timeSlots.map((slot) => {
            const isAvailable = getSlotAvailability(slot);
  return (
              <button
                key={slot}
                onClick={() => isAvailable && setSelectedTimeSlot(slot)}
                disabled={!isAvailable}
                className={`p-3 rounded-lg text-sm font-medium transition-all ${
                  selectedTimeSlot === slot
                    ? 'bg-primary text-white'
                    : isAvailable
                      ? isDark
                        ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      {/* Duration Selection */}
      <div>
        <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Duration
        </h3>
        <div className="flex space-x-2">
          {[1, 2, 3, 4].map((hours) => (
            <button
              key={hours}
              onClick={() => setDuration(hours)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                duration === hours
                  ? 'bg-primary text-white'
                  : isDark
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {hours} hour{hours > 1 ? 's' : ''}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const StepTwo = () => (
    <div className="space-y-6">
      <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
        Player Details
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Full Name *
          </label>
          <input
            type="text"
            value={playerDetails.name}
            onChange={(e) => setPlayerDetails({...playerDetails, name: e.target.value})}
            className={`w-full p-3 rounded-lg border ${
              isDark 
                ? 'bg-gray-800 border-gray-700 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } focus:ring-2 focus:ring-primary focus:border-transparent`}
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Email Address *
          </label>
          <input
            type="email"
            value={playerDetails.email}
            onChange={(e) => setPlayerDetails({...playerDetails, email: e.target.value})}
            className={`w-full p-3 rounded-lg border ${
              isDark 
                ? 'bg-gray-800 border-gray-700 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } focus:ring-2 focus:ring-primary focus:border-transparent`}
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Phone Number *
          </label>
          <input
            type="tel"
            value={playerDetails.phone}
            onChange={(e) => setPlayerDetails({...playerDetails, phone: e.target.value})}
            className={`w-full p-3 rounded-lg border ${
              isDark 
                ? 'bg-gray-800 border-gray-700 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } focus:ring-2 focus:ring-primary focus:border-transparent`}
            placeholder="Enter your phone number"
          />
        </div>

        <div>
          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Number of Players
          </label>
          <select
            value={playerDetails.players}
            onChange={(e) => setPlayerDetails({...playerDetails, players: parseInt(e.target.value)})}
            className={`w-full p-3 rounded-lg border ${
              isDark 
                ? 'bg-gray-800 border-gray-700 text-white' 
                : 'bg-white border-gray-300 text-gray-900'
            } focus:ring-2 focus:ring-primary focus:border-transparent`}
          >
            {[1, 2, 3, 4, 5, 6].map(num => (
              <option key={num} value={num}>{num} Player{num > 1 ? 's' : ''}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Booking Summary */}
      <div className={`p-6 rounded-xl border ${
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Booking Summary
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Venue:</span>
            <span className={isDark ? 'text-white' : 'text-gray-900'}>{venue.name}</span>
          </div>
          <div className="flex justify-between">
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Court:</span>
            <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedCourt?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Date:</span>
            <span className={isDark ? 'text-white' : 'text-gray-900'}>
              {new Date(selectedDate).toLocaleDateString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Time:</span>
            <span className={isDark ? 'text-white' : 'text-gray-900'}>{selectedTimeSlot}</span>
          </div>
          <div className="flex justify-between">
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Duration:</span>
            <span className={isDark ? 'text-white' : 'text-gray-900'}>{duration} hour{duration > 1 ? 's' : ''}</span>
          </div>
          <div className="border-t pt-2 mt-4">
            <div className="flex justify-between">
              <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Total:</span>
              <span className="font-bold text-lg text-primary">₹{calculateTotal()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const StepThree = () => (
    <div className="space-y-6">
      <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
        Payment & Confirmation
      </h2>

      {/* Payment Methods */}
      <div className={`p-6 rounded-xl border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
        <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Payment Method
        </h3>
        <div className="space-y-3">
          {[
            { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
            { id: 'upi', name: 'UPI Payment', icon: '📱' },
            { id: 'wallet', name: 'Digital Wallet', icon: '💰' }
          ].map((method) => (
            <label key={method.id} className="flex items-center p-3 rounded-lg border cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
              <input type="radio" name="payment" className="mr-3" />
              <span className="mr-2">{method.icon}</span>
              <span className={isDark ? 'text-white' : 'text-gray-900'}>{method.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Final Summary */}
      <div className={`p-6 rounded-xl border ${
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Final Booking Details
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Player Name:</span>
            <span className={isDark ? 'text-white' : 'text-gray-900'}>{playerDetails.name}</span>
          </div>
          <div className="flex justify-between">
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Venue:</span>
            <span className={isDark ? 'text-white' : 'text-gray-900'}>{venue.name}</span>
          </div>
          <div className="flex justify-between">
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Date & Time:</span>
            <span className={isDark ? 'text-white' : 'text-gray-900'}>
              {new Date(selectedDate).toLocaleDateString()} at {selectedTimeSlot}
            </span>
          </div>
          <div className="flex justify-between">
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Duration:</span>
            <span className={isDark ? 'text-white' : 'text-gray-900'}>{duration} hour{duration > 1 ? 's' : ''}</span>
          </div>
        </div>
        <div className="border-t pt-4 mt-4">
          <div className="flex justify-between items-center">
            <span className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Total Amount:
            </span>
            <span className="text-2xl font-bold text-primary">₹{calculateTotal()}</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-gray-50'} py-8`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Book Your Court
          </h1>
          <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Complete your booking in 3 simple steps
          </p>
        </div>

        <StepIndicator />

        <div className="mb-8">
          {currentStep === 1 && <StepOne />}
          {currentStep === 2 && <StepTwo />}
          {currentStep === 3 && <StepThree />}
        </div>

        <div className="flex justify-between">
          <button
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              currentStep === 1
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : isDark
                  ? 'bg-gray-700 text-white hover:bg-gray-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Previous
          </button>

          {currentStep === 3 ? (
            <button
              onClick={handleBookingSubmit}
              disabled={!playerDetails.name || !playerDetails.email || !playerDetails.phone}
              className={`px-8 py-3 rounded-lg font-medium transition-all ${
                !playerDetails.name || !playerDetails.email || !playerDetails.phone
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-primary text-white hover:bg-primary/90'
              }`}
            >
              Complete Booking
            </button>
          ) : (
            <button
              onClick={() => setCurrentStep(Math.min(3, currentStep + 1))}
              disabled={
                currentStep === 1 
                  ? !selectedDate || !selectedCourt || !selectedTimeSlot
                  : currentStep === 2 
                    ? !playerDetails.name || !playerDetails.email || !playerDetails.phone
                    : false
              }
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                (currentStep === 1 && (!selectedDate || !selectedCourt || !selectedTimeSlot)) ||
                (currentStep === 2 && (!playerDetails.name || !playerDetails.email || !playerDetails.phone))
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-primary text-white hover:bg-primary/90'
              }`}
            >
              Next Step
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;
