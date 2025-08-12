import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { 
  MapPin, 
  Star, 
  Clock, 
  Users, 
  Calendar,
  ArrowLeft,
  Phone,
  Mail,
  Globe,
  Parking,
  Shower,
  Wifi,
  Coffee,
  DollarSign
} from 'lucide-react';
import anime from 'animejs';

const VenueDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const [facility, setFacility] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    const fetchFacilityDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:5000/api/facilities/${id}`);
        if (response.ok) {
          const data = await response.json();
          setFacility(data);
        } else {
          console.error('Failed to fetch facility details');
        }
      } catch (error) {
        console.error('Error fetching facility details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchFacilityDetails();
    }
  }, [id]);

  useEffect(() => {
    if (pageRef.current && facility) {
      anime({
        targets: pageRef.current.querySelectorAll('.animate-on-scroll'),
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: anime.stagger(200),
        easing: 'easeOutExpo'
      });
    }
  }, [facility]);

  const handleBooking = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!selectedCourt || !selectedDate || !selectedTime) {
      alert('Please select court, date, and time');
      return;
    }
    setShowBookingModal(true);
  };

  const confirmBooking = async () => {
    try {
      const startTime = selectedTime;
      const endTime = new Date(`2000-01-01T${selectedTime}`);
      endTime.setHours(endTime.getHours() + selectedDuration);
      
      const bookingData = {
        court_id: selectedCourt.id,
        date: selectedDate,
        start_time: startTime,
        end_time: endTime.toTimeString().slice(0, 5)
      };

      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(bookingData)
      });

      if (response.ok) {
        const result = await response.json();
        alert(`Booking confirmed! Total: $${result.total_price}`);
        setShowBookingModal(false);
        navigate('/my-bookings');
      } else {
        const error = await response.json();
        alert(`Booking failed: ${error.message}`);
      }
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to create booking');
    }
  };

  const getAvailableTimes = () => {
    const times = [];
    for (let hour = 6; hour <= 22; hour++) {
      times.push(`${hour.toString().padStart(2, '0')}:00`);
    }
    return times;
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        isDark ? 'bg-dark-900' : 'bg-gray-50'
      }`}>
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!facility) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        isDark ? 'bg-dark-900' : 'bg-gray-50'
      }`}>
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Facility not found</h2>
          <Link to="/venues" className="text-primary-500 hover:text-primary-600">
            Back to Venues
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 text-white' 
        : 'bg-gradient-to-br from-primary-50 via-white to-accent-50 text-dark-900'
    }`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 glass border-b ${
        isDark ? 'border-dark-600' : 'border-gray-200'
      }`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/venues" className="flex items-center space-x-3">
              <ArrowLeft className="w-6 h-6" />
              <span>Back to Venues</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <Link
                to="/profile"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  isDark
                    ? 'text-white hover:text-primary-300'
                    : 'text-dark-700 hover:text-primary-600'
                }`}
              >
                Profile
              </Link>
              <Link
                to="/my-bookings"
                className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
              >
                My Bookings
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8" ref={pageRef}>
        {/* Facility Header */}
        <section className="mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Facility Image */}
            <div className="animate-on-scroll">
              <div className="w-full h-64 md:h-96 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl"></div>
            </div>

            {/* Facility Info */}
            <div className="animate-on-scroll">
              <h1 className="text-4xl font-bold mb-4">{facility.name}</h1>
              <p className={`text-lg opacity-80 mb-6 ${
                isDark ? 'text-white' : 'text-dark-700'
              }`}>
                {facility.description}
              </p>

              {/* Rating */}
              <div className="flex items-center space-x-2 mb-4">
                <Star className="w-6 h-6 text-yellow-500 fill-current" />
                <span className="text-xl font-semibold">{facility.avg_rating}</span>
                <span className="opacity-70">({facility.reviews?.length || 0} reviews)</span>
              </div>

              {/* Address */}
              <div className="flex items-center space-x-2 mb-4">
                <MapPin className="w-5 h-5 text-primary-500" />
                <span>{facility.address}</span>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-primary-500" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-primary-500" />
                  <span>info@{facility.name.toLowerCase().replace(/\s+/g, '')}.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-primary-500" />
                  <span>www.{facility.name.toLowerCase().replace(/\s+/g, '')}.com</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex space-x-4">
                <button
                  onClick={handleBooking}
                  className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium transition-colors"
                >
                  Book Now
                </button>
                <button className={`px-6 py-3 border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white rounded-lg font-medium transition-colors ${
                  isDark ? 'border-primary-400 text-primary-400 hover:bg-primary-400' : ''
                }`}>
                  Contact
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Courts Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 animate-on-scroll">Available Courts</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facility.courts?.map((court, index) => (
              <div
                key={court.id}
                className={`p-6 rounded-2xl glass hover:shadow-xl transition-all duration-300 animate-on-scroll ${
                  selectedCourt?.id === court.id ? 'ring-2 ring-primary-500' : ''
                }`}
                onClick={() => setSelectedCourt(court)}
              >
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-2">{court.name}</h3>
                  <div className="flex items-center justify-center space-x-2 mb-3">
                    <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-sm rounded-full">
                      {court.sport_type}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-primary-500 mb-2">
                    ${court.price_per_hour}/hr
                  </div>
                  <div className="text-sm opacity-70 mb-4">
                    <Clock className="w-4 h-4 inline mr-1" />
                    {court.operating_hours}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCourt(court);
                      setShowBookingModal(true);
                    }}
                    className="w-full px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
                  >
                    Select Court
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Amenities Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 animate-on-scroll">Amenities</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Parking, name: 'Free Parking', available: true },
              { icon: Shower, name: 'Shower Facilities', available: true },
              { icon: Wifi, name: 'Free WiFi', available: true },
              { icon: Coffee, name: 'Café', available: true },
              { icon: Users, name: 'Equipment Rental', available: true },
              { icon: Calendar, name: 'Online Booking', available: true },
              { icon: DollarSign, name: 'Flexible Payment', available: true },
              { icon: Clock, name: 'Extended Hours', available: true }
            ].map((amenity, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl glass animate-on-scroll ${
                  amenity.available ? 'opacity-100' : 'opacity-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <amenity.icon className={`w-6 h-6 ${
                    amenity.available ? 'text-primary-500' : 'text-gray-400'
                  }`} />
                  <span className="font-medium">{amenity.name}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 animate-on-scroll">Reviews</h2>
          {facility.reviews && facility.reviews.length > 0 ? (
            <div className="space-y-4">
              {facility.reviews.map((review, index) => (
                <div key={review.id} className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold">
                          {review.user_name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold">{review.user_name}</div>
                        <div className="text-sm opacity-70">
                          {new Date(review.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < review.rating
                              ? 'text-yellow-500 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="opacity-80">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 animate-on-scroll">
              <div className="w-24 h-24 bg-gray-200 dark:bg-dark-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No reviews yet</h3>
              <p className={`opacity-70 ${
                isDark ? 'text-white' : 'text-dark-700'
              }`}>
                Be the first to review this facility!
              </p>
            </div>
          )}
        </section>
      </main>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`w-full max-w-md p-6 rounded-2xl ${
            isDark ? 'bg-dark-800' : 'bg-white'
          }`}>
            <h3 className="text-2xl font-bold mb-4">Book Court</h3>
            
            {selectedCourt && (
              <div className="mb-4 p-4 bg-gray-100 dark:bg-dark-700 rounded-lg">
                <h4 className="font-semibold">{selectedCourt.name}</h4>
                <p className="text-sm opacity-70">{selectedCourt.sport_type}</p>
                <p className="text-primary-500 font-semibold">${selectedCourt.price_per_hour}/hr</p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className={`w-full px-3 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white'
                      : 'bg-white border-gray-300 text-dark-900'
                  }`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Time</label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white'
                      : 'bg-white border-gray-300 text-dark-900'
                  }`}
                >
                  <option value="">Select time</option>
                  {getAvailableTimes().map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Duration (hours)</label>
                <select
                  value={selectedDuration}
                  onChange={(e) => setSelectedDuration(parseInt(e.target.value))}
                  className={`w-full px-3 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white'
                      : 'bg-white border-gray-300 text-dark-900'
                  }`}
                >
                  {[1, 2, 3, 4, 5].map(hours => (
                    <option key={hours} value={hours}>{hours} hour{hours > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>

              {selectedCourt && selectedDate && selectedTime && (
                <div className="p-4 bg-primary-50 dark:bg-primary-900 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total Cost:</span>
                    <span className="text-xl font-bold text-primary-600">
                      ${(selectedCourt.price_per_hour * selectedDuration).toFixed(2)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowBookingModal(false)}
                className={`flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg font-medium transition-colors ${
                  isDark
                    ? 'border-dark-600 text-white hover:bg-dark-700'
                    : 'border-gray-300 text-dark-700 hover:bg-gray-50'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={confirmBooking}
                disabled={!selectedCourt || !selectedDate || !selectedTime}
                className="flex-1 px-4 py-2 bg-primary-500 hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VenueDetails;
