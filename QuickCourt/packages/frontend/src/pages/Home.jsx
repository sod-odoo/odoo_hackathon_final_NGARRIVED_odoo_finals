import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { getUpcomingBookings, getPastBookings } from '../data/mockBookings';
import './Home.css';

const Home = () => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('all-bookings');
  const [searchTerm, setSearchTerm] = useState('');
  const [bookingFilter, setBookingFilter] = useState('active');
  const [timeFilter, setTimeFilter] = useState('last-30-days');
  const [sportFilter, setSportFilter] = useState('all');
  const [filteredBookings, setFilteredBookings] = useState([]);
  
  // Mock user ID - this would come from auth context in real app
  const userId = 1;

  // Mock user data - replace with actual auth context
  const user = {
    name: "Sophia Carter",
    memberSince: "2021",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDx7c-hzgjB3TljmsdyGBKxQk4DtkxwEEmsvce0jsXPy4g67bVAdKfiBzVsuK1g5noaTy17_Pp1ItAP3ZMSvklzGWfn3KgLBXMxlKZIyHMQS3fORIZIacFbwa0EC7W2rTHXq7_vzYxuLra3KbAx25zw1wtKWtoZgGrxhFVhxEkaoBgn2jkP1pCj_rCCmCdeKeTttb8m3WcKZt0Xt5oEGROo9_dGLMMvMx9BFLW3AuK9q2oJ2q_XzQtop68uL8iilGvMoHWJqGDCfMA"
  };

  // Get the next upcoming booking
  const [upcomingBooking, setUpcomingBooking] = useState(null);
  
  useEffect(() => {
    const upcoming = getUpcomingBookings(userId);
    if (upcoming.length > 0) {
      setUpcomingBooking(formatBookingForDisplay(upcoming[0]));
    }
  }, [userId]);

  // Mock countdown data
  const [countdown, setCountdown] = useState({
    hours: "02",
    minutes: "30", 
    seconds: "15"
  });

  // Mock past bookings
  const pastBookings = [
    {
      id: 1,
      title: "Court 1 at City Sports Center",
      sport: "Tennis",
      time: "5:00 PM - 6:00 PM",
      date: "Yesterday",
      rating: 4.5,
      reviews: 2,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASHVNv98zoN96d5mpONs87kC9H_gaafbUuh_WqIsTXZbgYiHPzmLettg75jXAbFXFDlwchfNfXTKCZMGqdFKL-c8B43tSFKsC9L1pTZHwnVx3CPoaiNZPOAFwmPgiN9XiG-W2O_AUviMn4j0-4NXIx_ahix8InmR9NGpj62oY64X0H0hKsLU1-ZWbXC4ptGWR157WfxdHB19ZSVeDbnO5eGmxN4xp45k0MFUbMT3IkBNIyeDOkS30SmWAbirPHPNYi1a4iW7jyqeU"
    },
    {
      id: 2,
      title: "Court 2 at Community Gym",
      sport: "Basketball",
      time: "7:00 PM - 8:00 PM",
      date: "2 days ago",
      rating: 3,
      reviews: 1,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8hQpHbOfFJ8qHu0caMt3XLhbR2UayqgQrWRqalI7omgsfTuQLQ68Q1QKpNIecKYmCJSHLvYta0-wRZf3nI0YKPI9EYEHiiahelP_LKzVyunIqHoqSQId-A-TNaQyiDVTmUJuhb45cs1J9V9EqhKnVf9SP9xfJiAemG05dixz27R3EmvRqaGEQHg04_UCGLhepst24WAOR7OCzlG5UoC-Obp2AImhwpro2R3hqxbROIKLFedJZBxGbyq1VjRW7PS6BJ4ucQUEiYXY"
    }
  ];

  // Format booking data for display
  const formatBookingForDisplay = (booking) => ({
    id: booking.id,
    title: `${booking.courtName} at ${booking.venueName}`,
    sport: booking.sport,
    time: `${booking.startTime} - ${booking.endTime}`,
    date: booking.date,
    image: booking.image,
    rating: 4.5, // Mock rating for now
    reviews: 2 // Mock review count for now
  });

  // Effect to load and filter bookings
  useEffect(() => {
    const loadBookings = () => {
      const upcoming = getUpcomingBookings(userId).map(formatBookingForDisplay);
      const past = getPastBookings(userId).map(formatBookingForDisplay);
      
      let filtered = bookingFilter === 'active' ? upcoming : past;
      
      // Apply time filter to past bookings
      if (bookingFilter === 'cancelled') {
        const now = new Date();
        if (timeFilter === 'last-30-days') {
          const thirtyDaysAgo = new Date(now.setDate(now.getDate() - 30));
          filtered = filtered.filter(booking => new Date(booking.date) >= thirtyDaysAgo);
        } else if (timeFilter === 'last-6-months') {
          const sixMonthsAgo = new Date(now.setMonth(now.getMonth() - 6));
          filtered = filtered.filter(booking => new Date(booking.date) >= sixMonthsAgo);
        }
      }
      
      // Apply sport filter
      if (sportFilter !== 'all') {
        filtered = filtered.filter(booking => booking.sport.toLowerCase() === sportFilter.toLowerCase());
      }
      
      // Apply search term
      if (searchTerm) {
        const search = searchTerm.toLowerCase();
        filtered = filtered.filter(booking => 
          booking.title.toLowerCase().includes(search) ||
          booking.sport.toLowerCase().includes(search) ||
          booking.date.includes(search)
        );
      }
      
      setFilteredBookings(filtered);
    };
    
    loadBookings();
  }, [userId, bookingFilter, timeFilter, sportFilter, searchTerm]);

  const tabs = [
    { 
      id: 'profile', 
      label: 'Profile',
      path: '/profile'
    },
    { 
      id: 'all-bookings', 
      label: 'All Bookings',
      path: '/'
    },
    { 
      id: 'payment-methods', 
      label: 'Payment Methods',
      path: '/payment-methods'
    },
    { 
      id: 'settings', 
      label: 'Settings',
      path: '/settings'
    }
  ];

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          width="18px"
          height="18px"
          fill={i <= rating ? "#67ccbd" : "none"}
          stroke={i <= rating ? "#67ccbd" : "#67ccbd"}
          viewBox="0 0 256 256"
        >
          <path d="M234.5,114.38l-45.1,39.36,13.51,58.6a16,16,0,0,1-23.84,17.34l-51.11-31-51,31a16,16,0,0,1-23.84-17.34L66.61,153.8,21.5,114.38a16,16,0,0,1,9.11-28.06l59.46-5.15,23.21-55.36a15.95,15.95,0,0,1,29.44,0h0L166,81.17l59.44,5.15a16,16,0,0,1,9.11,28.06Z" />
        </svg>
      );
    }
    return stars;
  };

  return (
    <div className={`home-page ${isDark ? 'dark' : 'light'}`}>
      <div className="page-wrapper">
        {/* Sidebar - User Profile */}
        <div className="sidebar">
          <div className="user-profile">
            <div className="user-avatar">
              <div
                className="avatar-image"
                style={{ backgroundImage: `url("${user.avatar}")` }}
              />
            </div>
            <div className="user-info">
              <p className="user-name">{user.name}</p>
              <p className="user-member">Member since {user.memberSince}</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="nav-tabs">
            <div className="tabs-border">
              {tabs.map((tab) => (
                <Link
                  key={tab.id}
                  to={tab.path}
                  className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={(e) => {
                    if (tab.id === 'all-bookings') {
                      e.preventDefault(); // Don't navigate if already on bookings
                      setActiveTab(tab.id);
                    }
                  }}
                >
                  {tab.id === 'profile' && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                    </svg>
                  )}
                  {tab.id === 'all-bookings' && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                    </svg>
                  )}
                  {tab.id === 'payment-methods' && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
                    </svg>
                  )}
                  {tab.id === 'settings' && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
                    </svg>
                  )}
                  <p>{tab.label}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="main-content">
          <div className="content-header">
            <div className="header-text">
              <h1>All Bookings</h1>
              <p>Manage your upcoming and past court reservations</p>
            </div>
          </div>

          {/* Active Tab Indicator */}
          <div className="active-tabs">
            <div className="active-tab-border">
              <button 
                className={`active-tab-btn ${bookingFilter === 'active' ? 'active' : ''}`}
                onClick={() => setBookingFilter('active')}
              >
                Active
              </button>
              <button 
                className={`active-tab-btn ${bookingFilter === 'cancelled' ? 'active' : ''}`}
                onClick={() => setBookingFilter('cancelled')}
              >
                Cancelled
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="search-section">
            <div className="search-container">
              <div className="search-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search by location, date, or sport"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          {/* Upcoming Bookings */}
          <section className="upcoming-section">
            <h3>Upcoming Bookings</h3>
            {upcomingBooking ? (
              <div className="booking-card">
                <div className="booking-info">
                  <p className="booking-date">{upcomingBooking.date}</p>
                  <p className="booking-title">{upcomingBooking.title}</p>
                  <p className="booking-details">{upcomingBooking.sport} · {upcomingBooking.time}</p>
                  
                  {/* Progress Bar */}
                  <div className="booking-progress">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: '75%' }}></div>
                    </div>
                    <span className="progress-text">75% Full</span>
                  </div>
                </div>
                <div 
                  className="booking-image"
                  style={{ backgroundImage: `url("${upcomingBooking.image}")` }}
                />
              </div>
            ) : (
              <div className="booking-card">
                <div className="booking-info">
                  <p className="booking-title">No upcoming bookings</p>
                  <p className="booking-details">Book a court to get started</p>
                </div>
              </div>
            )}
          </section>

          {/* Countdown Timer */}
          <div className="countdown-section">
            <div className="countdown-item">
              <div className="countdown-number">{countdown.hours}</div>
              <div className="countdown-label">Hours</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-number">{countdown.minutes}</div>
              <div className="countdown-label">Minutes</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-number">{countdown.seconds}</div>
              <div className="countdown-label">Seconds</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button className="btn btn-secondary">
              Export to Calendar
            </button>
            <button className="btn btn-secondary">
              Download Receipt
            </button>
          </div>

          {/* Past Bookings */}
          <section className="past-bookings-section">
            <h3>Past Bookings</h3>
            
            {/* Filter Buttons */}
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${timeFilter === 'last-30-days' ? 'active' : ''}`}
                onClick={() => setTimeFilter('last-30-days')}
              >
                Last 30 days
              </button>
              <button 
                className={`filter-btn ${timeFilter === 'last-6-months' ? 'active' : ''}`}
                onClick={() => setTimeFilter('last-6-months')}
              >
                Last 6 months
              </button>
              <button 
                className={`filter-btn ${timeFilter === 'all-time' ? 'active' : ''}`}
                onClick={() => setTimeFilter('all-time')}
              >
                All time
              </button>
              <button 
                className={`filter-btn ${sportFilter === 'basketball' ? 'active' : ''}`}
                onClick={() => setSportFilter(sportFilter === 'basketball' ? 'all' : 'basketball')}
              >
                Basketball
              </button>
            </div>

            {/* Past Booking Items */}
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="past-booking-item">
                <div className="booking-card">
                  <div className="booking-info">
                    <p className="booking-date">{booking.date}</p>
                    <p className="booking-title">{booking.title}</p>
                    <p className="booking-details">{booking.sport} · {booking.time}</p>
                  </div>
                  <div 
                    className="booking-image"
                    style={{ backgroundImage: `url("${booking.image}")` }}
                  />
                </div>

                {/* Rating Display */}
                <div className="rating-section">
                  <div className="rating-summary">
                    <p className="rating-number">{booking.rating}</p>
                    <div className="stars-container">
                      {renderStars(booking.rating)}
                    </div>
                    <p className="reviews-count">{booking.reviews} review{booking.reviews !== 1 ? 's' : ''}</p>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Pagination */}
          <div className="pagination">
            <button className="pagination-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="18px" height="18px" fill="currentColor" viewBox="0 0 256 256">
                <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"></path>
              </svg>
            </button>
            <Link to="#" className="pagination-number active">1</Link>
            <Link to="#" className="pagination-number">2</Link>
            <Link to="#" className="pagination-number">3</Link>
            <span className="pagination-dots">...</span>
            <Link to="#" className="pagination-number">10</Link>
            <button className="pagination-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="18px" height="18px" fill="currentColor" viewBox="0 0 256 256">
                <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
