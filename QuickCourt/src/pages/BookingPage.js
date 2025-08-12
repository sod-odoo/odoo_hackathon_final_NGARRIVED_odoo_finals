import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Calendar, Clock, MapPin, DollarSign, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';
import anime from 'animejs';

const BookingPage = () => {
  const { courtId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [court, setCourt] = useState(null);
  const [venue, setVenue] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [duration, setDuration] = useState(1);
  const [loading, setLoading] = useState(true);
  const [bookingStep, setBookingStep] = useState(1); // 1: details, 2: confirmation, 3: payment

  // Mock data - replace with API call
  useEffect(() => {
    setTimeout(() => {
      setCourt({
        id: courtId,
        name: "Court A",
        sport: "Badminton",
        price: 25,
        status: "available"
      });
      setVenue({
        name: "Elite Sports Complex",
        address: "123 Sports Avenue, Downtown District",
        city: "Metro City"
      });
      setLoading(false);
    }, 1000);
  }, [courtId]);

  useEffect(() => {
    if (court && venue) {
      anime({
        targets: '.booking-card',
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 600,
        easing: 'easeOutCubic',
        delay: anime.stagger(100)
      });
    }
  }, [court, venue]);

  const handleNext = () => {
    if (bookingStep === 1 && (!selectedDate || !selectedTime)) {
      alert('Please select date and time');
      return;
    }
    if (bookingStep < 3) {
      setBookingStep(bookingStep + 1);
    }
  };

  const handleBack = () => {
    if (bookingStep > 1) {
      setBookingStep(bookingStep - 1);
    }
  };

  const handleConfirmBooking = () => {
    // Simulate booking confirmation
    setTimeout(() => {
      navigate('/booking-confirmation', { 
        state: { 
          bookingId: 'BK' + Date.now(),
          court: court,
          venue: venue,
          date: selectedDate,
          time: selectedTime,
          duration: duration,
          total: court.price * duration
        }
      });
    }, 2000);
  };

  const calculateTotal = () => {
    return court ? court.price * duration : 0;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-dark-900 dark:to-dark-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Loading booking details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-dark-900 dark:to-dark-800">
      {/* Header */}
      <div className="bg-white dark:bg-dark-800 shadow-sm border-b border-gray-200 dark:border-dark-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center text-gray-600 dark:text-gray-300 hover:text-primary-500 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Step {bookingStep} of 3
              </div>
              <div className="flex space-x-1">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className={`w-3 h-3 rounded-full ${
                      step <= bookingStep ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Booking Details */}
            {bookingStep === 1 && (
              <div className="booking-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Booking Details</h2>
                
                {/* Court Information */}
                <div className="bg-gray-50 dark:bg-dark-700 rounded-xl p-6 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Court Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                        <span className="text-xl font-bold text-primary-600 dark:text-primary-400">
                          {court.sport.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-white">{court.name}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{court.sport}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary-500">${court.price}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">per hour</div>
                    </div>
                  </div>
                </div>

                {/* Venue Information */}
                <div className="bg-gray-50 dark:bg-dark-700 rounded-xl p-6 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Venue Information</h3>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-primary-500" />
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{venue.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {venue.address}, {venue.city}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Date and Time Selection */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Select Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full p-4 border border-gray-200 dark:border-dark-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-dark-700 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Select Time
                    </label>
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full p-4 border border-gray-200 dark:border-dark-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-dark-700 dark:text-white"
                    >
                      <option value="">Choose time</option>
                      <option value="09:00">9:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="13:00">1:00 PM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                      <option value="17:00">5:00 PM</option>
                      <option value="18:00">6:00 PM</option>
                      <option value="19:00">7:00 PM</option>
                      <option value="20:00">8:00 PM</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                      Duration (hours)
                    </label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(parseInt(e.target.value))}
                      className="w-full p-4 border border-gray-200 dark:border-dark-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-dark-700 dark:text-white"
                    >
                      <option value={1}>1 hour</option>
                      <option value={2}>2 hours</option>
                      <option value={3}>3 hours</option>
                      <option value={4}>4 hours</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Confirmation */}
            {bookingStep === 2 && (
              <div className="booking-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Confirm Your Booking</h2>
                
                <div className="space-y-6">
                  {/* Booking Summary */}
                  <div className="bg-gray-50 dark:bg-dark-700 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Booking Summary</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-300">Court:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{court.name} ({court.sport})</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-300">Venue:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{venue.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-300">Date:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{formatDate(selectedDate)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-300">Time:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-300">Duration:</span>
                        <span className="font-medium text-gray-900 dark:text-white">{duration} hour{duration > 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-300">Price per hour:</span>
                        <span className="font-medium text-gray-900 dark:text-white">${court.price}</span>
                      </div>
                      <div className="border-t border-gray-200 dark:border-dark-600 pt-3">
                        <div className="flex justify-between">
                          <span className="text-lg font-semibold text-gray-900 dark:text-white">Total:</span>
                          <span className="text-2xl font-bold text-primary-500">${calculateTotal()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Terms and Conditions */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-blue-700 dark:text-blue-300">
                        <p className="font-medium mb-2">Important Information:</p>
                        <ul className="space-y-1 list-disc list-inside">
                          <li>Bookings are non-refundable</li>
                          <li>Please arrive 10 minutes before your scheduled time</li>
                          <li>Bring your own equipment or rent from the venue</li>
                          <li>Follow venue rules and regulations</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {bookingStep === 3 && (
              <div className="booking-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Payment</h2>
                
                <div className="space-y-6">
                  {/* Payment Methods */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Select Payment Method</h3>
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-dark-700 rounded-lg cursor-pointer hover:border-primary-300">
                        <input type="radio" name="payment" value="card" defaultChecked className="text-primary-500" />
                        <CreditCard className="w-5 h-5 text-primary-500" />
                        <span className="font-medium text-gray-900 dark:text-white">Credit/Debit Card</span>
                      </label>
                      <label className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-dark-700 rounded-lg cursor-pointer hover:border-primary-300">
                        <input type="radio" name="payment" value="wallet" className="text-primary-500" />
                        <div className="w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">W</span>
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">Digital Wallet</span>
                      </label>
                    </div>
                  </div>

                  {/* Payment Form */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full p-4 border border-gray-200 dark:border-dark-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-dark-700 dark:text-white"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full p-4 border border-gray-200 dark:border-dark-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-dark-700 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full p-4 border border-gray-200 dark:border-dark-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-dark-700 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Total Amount */}
                  <div className="bg-gray-50 dark:bg-dark-700 rounded-xl p-6">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">Total Amount:</span>
                      <span className="text-3xl font-bold text-primary-500">${calculateTotal()}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between">
              <button
                onClick={handleBack}
                disabled={bookingStep === 1}
                className="px-6 py-3 border border-gray-300 dark:border-dark-600 text-gray-700 dark:text-gray-300 rounded-lg hover:border-primary-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Back
              </button>
              
              {bookingStep === 3 ? (
                <button
                  onClick={handleConfirmBooking}
                  className="px-8 py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors flex items-center space-x-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>Confirm Booking</span>
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-8 py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition-colors"
                >
                  Next
                </button>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Summary Card */}
            <div className="booking-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Summary</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Court</span>
                  <span className="font-medium text-gray-900 dark:text-white">{court.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Sport</span>
                  <span className="font-medium text-gray-900 dark:text-white">{court.sport}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Price/Hour</span>
                  <span className="font-medium text-gray-900 dark:text-white">${court.price}</span>
                </div>
                {selectedDate && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Date</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {new Date(selectedDate).toLocaleDateString()}
                    </span>
                  </div>
                )}
                {selectedTime && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Time</span>
                    <span className="font-medium text-gray-900 dark:text-white">{selectedTime}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-300">Duration</span>
                  <span className="font-medium text-gray-900 dark:text-white">{duration} hr</span>
                </div>
                <div className="border-t border-gray-200 dark:border-dark-600 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">Total</span>
                    <span className="text-2xl font-bold text-primary-500">${calculateTotal()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Card */}
            <div className="booking-card bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">Need Help?</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300 mb-4">
                If you have any questions about your booking, please contact our support team.
              </p>
              <button className="w-full py-2 px-4 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
