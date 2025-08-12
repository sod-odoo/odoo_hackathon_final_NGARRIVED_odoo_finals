import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Calendar, Clock, MapPin, DollarSign, Download, Share2, Home, BookOpen } from 'lucide-react';
import anime from 'animejs';

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state;

  useEffect(() => {
    if (bookingData) {
      anime({
        targets: '.confirmation-card',
        opacity: [0, 1],
        scale: [0.9, 1],
        duration: 800,
        easing: 'easeOutCubic',
        delay: anime.stagger(200)
      });
    }
  }, [bookingData]);

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-dark-900 dark:to-dark-800 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">No booking data found</h2>
          <button 
            onClick={() => navigate('/home')}
            className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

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

  const handleDownloadReceipt = () => {
    // Simulate downloading receipt
    const receiptContent = `
      QuickCourt - Booking Receipt
      
      Booking ID: ${bookingData.bookingId}
      Court: ${bookingData.court.name} (${bookingData.court.sport})
      Venue: ${bookingData.venue.name}
      Date: ${formatDate(bookingData.date)}
      Time: ${bookingData.time}
      Duration: ${bookingData.duration} hour(s)
      Total: $${bookingData.total}
      
      Thank you for choosing QuickCourt!
    `;
    
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `booking-${bookingData.bookingId}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Court Booking',
        text: `I just booked ${bookingData.court.name} at ${bookingData.venue.name} for ${formatDate(bookingData.date)} at ${bookingData.time}!`,
        url: window.location.href
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-dark-900 dark:to-dark-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Header */}
        <div className="confirmation-card text-center mb-8">
          <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Your court has been successfully booked. You'll receive a confirmation email shortly.
          </p>
        </div>

        {/* Booking Details */}
        <div className="confirmation-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Booking Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                  <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                    {bookingData.court.sport.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{bookingData.court.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{bookingData.court.sport}</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-primary-500" />
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">{bookingData.venue.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {bookingData.venue.address}, {bookingData.venue.city}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-primary-500" />
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">Date</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {formatDate(bookingData.date)}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-primary-500" />
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">Time</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{bookingData.time}</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-5 h-5 text-primary-500 flex items-center justify-center">
                  <span className="text-xs font-bold">⏱</span>
                </div>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">Duration</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {bookingData.duration} hour{bookingData.duration > 1 ? 's' : ''}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <DollarSign className="w-5 h-5 text-primary-500" />
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">Total Amount</div>
                  <div className="text-2xl font-bold text-primary-500">${bookingData.total}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking ID */}
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-dark-700">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-300">Booking ID:</span>
              <span className="font-mono text-lg font-semibold text-gray-900 dark:text-white bg-gray-100 dark:bg-dark-700 px-3 py-2 rounded">
                {bookingData.bookingId}
              </span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="confirmation-card bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-100 mb-6">What's Next?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📧</span>
              </div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Confirmation Email</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Check your email for detailed booking information and venue directions.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Arrive Early</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Please arrive 10 minutes before your scheduled time to check in.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎾</span>
              </div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Bring Equipment</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Bring your own equipment or rent from the venue if needed.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="confirmation-card flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleDownloadReceipt}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 text-gray-700 dark:text-gray-300 rounded-lg hover:border-primary-300 transition-colors"
          >
            <Download className="w-5 h-5" />
            <span>Download Receipt</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 text-gray-700 dark:text-gray-300 rounded-lg hover:border-primary-300 transition-colors"
          >
            <Share2 className="w-5 h-5" />
            <span>Share Booking</span>
          </button>

          <button
            onClick={() => navigate('/my-bookings')}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            <BookOpen className="w-5 h-5" />
            <span>View My Bookings</span>
          </button>

          <button
            onClick={() => navigate('/home')}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            <Home className="w-5 h-5" />
            <span>Go to Home</span>
          </button>
        </div>

        {/* Additional Information */}
        <div className="confirmation-card bg-gray-50 dark:bg-dark-700 rounded-2xl p-6 mt-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Important Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
            <div>
              <p className="mb-2"><strong>Cancellation Policy:</strong> Bookings are non-refundable. Please contact the venue directly for any changes.</p>
              <p className="mb-2"><strong>Late Arrival:</strong> If you're more than 15 minutes late, your booking may be forfeited.</p>
            </div>
            <div>
              <p className="mb-2"><strong>Venue Rules:</strong> Please follow all venue rules and regulations during your visit.</p>
              <p className="mb-2"><strong>Contact:</strong> For any issues, contact the venue directly or our support team.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
