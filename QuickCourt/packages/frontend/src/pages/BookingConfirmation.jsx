import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const BookingConfirmation = () => {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const { bookingId } = useParams();

  // Mock booking data - in real app, fetch from API
  const booking = {
    id: bookingId || 'ABC123XYZ',
    venue: {
      name: 'Anytown Sports Complex',
      address: '123 Elm Street, Anytown, USA',
      phone: '(555) 123-4567',
      email: 'info@anytownsports.com'
    },
    sport: 'Badminton',
    date: 'July 20, 2024',
    timeSlot: '10:00 AM - 11:00 AM',
    duration: '1 hour',
    court: 'Court 1',
    pricing: {
      venueFee: 50.00,
      additionalCharges: 5.00,
      total: 55.00
    },
    payment: {
      method: 'Credit Card',
      transactionId: 'XYZ789ABC'
    },
    status: 'confirmed'
  };

  const handleResendConfirmation = () => {
    // Simulate resending confirmation
    alert('Confirmation email has been resent to your email address');
  };

  const handleViewBookingDetails = () => {
    // Navigate to booking details or show modal
    alert('Booking details will be displayed here');
  };

  const handleAddToCalendar = () => {
    // Add to calendar functionality
    alert('Event has been added to your calendar');
  };

  const InfoCard = ({ icon, title, value, subtitle }) => (
    <div className={`flex items-center gap-4 px-4 min-h-[72px] py-2 ${
      isDark ? 'bg-gray-800' : 'bg-gray-50'
    }`}>
      <div className={`flex items-center justify-center rounded-lg shrink-0 size-12 ${
        isDark ? 'bg-gray-700 text-white' : 'bg-green-100 text-gray-800'
      }`}>
        {icon}
      </div>
      <div className="flex flex-col justify-center">
        <p className={`text-base font-medium leading-normal line-clamp-1 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          {title}
        </p>
        <p className={`text-sm font-normal leading-normal line-clamp-2 ${
          isDark ? 'text-gray-400' : 'text-gray-600'
        }`}>
          {value}
        </p>
        {subtitle && (
          <p className={`text-xs font-normal leading-normal ${
            isDark ? 'text-gray-500' : 'text-gray-500'
          }`}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center ${
            isDark ? 'bg-green-800' : 'bg-green-100'
          }`}>
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className={`text-3xl font-bold mb-2 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Your Booking is Confirmed!
          </h1>
          <p className={`text-lg ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            A confirmation has been sent to your email address.
          </p>
        </div>

        {/* Booking Details Card */}
        <div className={`rounded-xl shadow-lg mb-6 overflow-hidden ${
          isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        }`}>
          {/* Venue Information */}
          <InfoCard
            icon={
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            }
            title={booking.venue.name}
            value={booking.venue.address}
          />

          <InfoCard
            icon={
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            }
            title="Sport"
            value={booking.sport}
          />

          <InfoCard
            icon={
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
              </svg>
            }
            title="Date"
            value={booking.date}
          />

          <InfoCard
            icon={
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z"/>
              </svg>
            }
            title="Time Slot"
            value={booking.timeSlot}
          />

          <InfoCard
            icon={
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            }
            title="Duration"
            value={booking.duration}
          />

          <InfoCard
            icon={
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
              </svg>
            }
            title="Booking Reference"
            value={booking.id}
          />
        </div>

        {/* Cost Breakdown */}
        <div className={`rounded-xl shadow-lg mb-6 p-6 ${
          isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        }`}>
          <h3 className={`text-lg font-bold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Cost Breakdown
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Venue Fee</span>
              <span className={isDark ? 'text-white' : 'text-gray-900'}>
                ${booking.pricing.venueFee.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Additional Charges</span>
              <span className={isDark ? 'text-white' : 'text-gray-900'}>
                ${booking.pricing.additionalCharges.toFixed(2)}
              </span>
            </div>
            <hr className={isDark ? 'border-gray-700' : 'border-gray-200'} />
            <div className="flex justify-between font-bold text-lg">
              <span className={isDark ? 'text-white' : 'text-gray-900'}>Total Amount Paid</span>
              <span className="text-green-600">${booking.pricing.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Payment Information */}
        <div className={`rounded-xl shadow-lg mb-6 p-6 ${
          isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        }`}>
          <h3 className={`text-lg font-bold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Payment Information
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Payment Method</span>
              <span className={isDark ? 'text-white' : 'text-gray-900'}>{booking.payment.method}</span>
            </div>
            <div className="flex justify-between">
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Transaction ID</span>
              <span className={isDark ? 'text-white' : 'text-gray-900'}>{booking.payment.transactionId}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 mb-6">
          <button 
            onClick={handleViewBookingDetails}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            View Booking Details
          </button>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button 
              className={`py-3 px-6 rounded-lg font-semibold transition-colors ${
                isDark 
                  ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
              }`}
            >
              Get Directions
            </button>
            <button 
              className={`py-3 px-6 rounded-lg font-semibold transition-colors ${
                isDark 
                  ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
              }`}
            >
              Contact Venue
            </button>
          </div>
        </div>

        {/* Additional Actions */}
        <div className={`rounded-xl shadow-lg p-6 ${
          isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        }`}>
          <h3 className={`text-lg font-bold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Additional Actions
          </h3>
          <div className="space-y-3">
            <button 
              onClick={handleAddToCalendar}
              className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                isDark 
                  ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
              }`}
            >
              Add to Calendar
            </button>
            <Link 
              to="/profile/bookings"
              className={`block w-full py-3 px-6 rounded-lg font-semibold text-center transition-colors ${
                isDark 
                  ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
              }`}
            >
              View in Profile
            </Link>
            <button 
              onClick={handleResendConfirmation}
              className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                isDark 
                  ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
              }`}
            >
              Resend Confirmation Email
            </button>
          </div>
        </div>

        {/* Venue Contact */}
        <div className={`rounded-xl shadow-lg mt-6 p-6 ${
          isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        }`}>
          <h3 className={`text-lg font-bold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Venue Contact
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Phone</span>
              <a 
                href={`tel:${booking.venue.phone}`}
                className="text-blue-600 hover:text-blue-700"
              >
                {booking.venue.phone}
              </a>
            </div>
            <div className="flex justify-between">
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Email</span>
              <a 
                href={`mailto:${booking.venue.email}`}
                className="text-blue-600 hover:text-blue-700"
              >
                {booking.venue.email}
              </a>
            </div>
          </div>
        </div>

        {/* Policies */}
        <div className={`rounded-xl shadow-lg mt-6 p-6 ${
          isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
        }`}>
          <h3 className={`text-lg font-bold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Policies
          </h3>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Cancellations must be made at least 24 hours in advance to receive a full refund.{' '}
            <Link to="/policies" className="text-blue-600 hover:text-blue-700">
              View Full Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
