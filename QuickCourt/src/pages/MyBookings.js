import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Star, 
  X,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  Filter,
  Search
} from 'lucide-react';
import anime from 'animejs';

const MyBookings = () => {
  const { user } = useAuth();
  const { isDark } = useTheme();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredBookings, setFilteredBookings] = useState([]);
  const pageRef = useRef(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        if (!token) {
          setLoading(false);
          return;
        }

        const response = await fetch('http://localhost:5000/api/bookings', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          setBookings(data);
          setFilteredBookings(data);
        } else {
          console.error('Failed to fetch bookings');
        }
      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  useEffect(() => {
    if (pageRef.current && bookings.length > 0) {
      anime({
        targets: pageRef.current.querySelectorAll('.animate-on-scroll'),
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: anime.stagger(200),
        easing: 'easeOutExpo'
      });
    }
  }, [bookings]);

  useEffect(() => {
    let filtered = bookings;

    // Apply status filter
    if (filter !== 'all') {
      filtered = filtered.filter(booking => booking.status === filter);
    }

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(booking =>
        booking.facility_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.court_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.sport_type.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredBookings(filtered);
  }, [bookings, filter, searchQuery]);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/bookings/${bookingId}/cancel`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Update local state
        setBookings(bookings.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: 'cancelled' }
            : booking
        ));
        alert('Booking cancelled successfully');
      } else {
        const error = await response.json();
        alert(`Failed to cancel booking: ${error.message}`);
      }
    } catch (error) {
      console.error('Error cancelling booking:', error);
      alert('Failed to cancel booking');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'cancelled':
        return <X className="w-5 h-5 text-red-500" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'completed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default:
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    const time = new Date(`2000-01-01T${timeString}`);
    return time.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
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
            <Link to="/home" className="flex items-center space-x-3">
              <ArrowLeft className="w-6 h-6" />
              <span>Back to Home</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <Link
                to="/venues"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  isDark
                    ? 'text-white hover:text-primary-300'
                    : 'text-dark-700 hover:text-primary-600'
                }`}
              >
                Book More
              </Link>
              <Link
                to="/profile"
                className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
              >
                Profile
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8" ref={pageRef}>
        {/* Page Header */}
        <section className="mb-8">
          <h1 className="text-4xl font-bold mb-4 animate-on-scroll">My Bookings</h1>
          <p className={`text-xl opacity-80 animate-on-scroll ${
            isDark ? 'text-white' : 'text-dark-700'
          }`}>
            Manage and track all your sports facility bookings
          </p>
        </section>

        {/* Stats Overview */}
        <section className="mb-8">
          <div className="grid md:grid-cols-4 gap-6">
            <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-70">Total Bookings</p>
                  <p className="text-2xl font-bold">{bookings.length}</p>
                </div>
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
              </div>
            </div>
            
            <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-70">Confirmed</p>
                  <p className="text-2xl font-bold text-green-600">
                    {bookings.filter(b => b.status === 'confirmed').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </div>
            
            <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-70">Completed</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {bookings.filter(b => b.status === 'completed').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </div>
            
            <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-70">Cancelled</p>
                  <p className="text-2xl font-bold text-red-600">
                    {bookings.filter(b => b.status === 'cancelled').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-xl flex items-center justify-center">
                  <X className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filters and Search */}
        <section className="mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
                  isDark ? 'text-dark-400' : 'text-gray-400'
                }`} />
                <input
                  type="text"
                  placeholder="Search bookings by facility, court, or sport..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white placeholder-dark-400 focus:border-primary-500'
                      : 'bg-white border-gray-300 text-dark-900 placeholder-gray-400 focus:ring-primary-500'
                  }`}
                />
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  isDark
                    ? 'bg-dark-700 border-dark-600 text-white focus:border-primary-500'
                    : 'bg-white border-gray-300 text-dark-900 focus:ring-primary-500'
                }`}
              >
                <option value="all">All Status</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </section>

        {/* Results Count */}
        <section className="mb-6">
          <p className={`text-lg animate-on-scroll ${
            isDark ? 'text-white' : 'text-dark-700'
          }`}>
            Showing <span className="font-semibold text-primary-500">{filteredBookings.length}</span> of {bookings.length} bookings
          </p>
        </section>

        {/* Bookings List */}
        <section>
          {filteredBookings.length === 0 ? (
            <div className="text-center py-12 animate-on-scroll">
              <div className="w-24 h-24 bg-gray-200 dark:bg-dark-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No bookings found</h3>
              <p className={`opacity-70 mb-6 ${
                isDark ? 'text-white' : 'text-dark-700'
              }`}>
                {bookings.length === 0 
                  ? "You haven't made any bookings yet. Start by exploring our venues!"
                  : "Try adjusting your search criteria or filters"
                }
              </p>
              {bookings.length === 0 && (
                <Link
                  to="/venues"
                  className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium transition-colors"
                >
                  Explore Venues
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((booking, index) => (
                <div
                  key={booking.id}
                  className={`p-6 rounded-2xl glass animate-on-scroll`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <h3 className="font-semibold text-xl">{booking.facility_name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-primary-500" />
                          <span className="text-sm opacity-70">{booking.court_name}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Star className="w-4 h-4 text-primary-500" />
                          <span className="text-sm opacity-70">{booking.sport_type}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-primary-500" />
                          <span className="text-sm opacity-70">{formatDate(booking.date)}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-primary-500" />
                          <span className="text-sm opacity-70">
                            {formatTime(booking.start_time)} - {formatTime(booking.end_time)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-lg font-semibold text-primary-500">
                          ${booking.total_price}
                        </div>
                        
                        {booking.status === 'confirmed' && (
                          <button
                            onClick={() => handleCancelBooking(booking.id)}
                            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors text-sm"
                          >
                            Cancel Booking
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default MyBookings;
