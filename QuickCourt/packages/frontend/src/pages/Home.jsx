import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import homeService from '../services/homeService';
import './Home.css';

const Home = () => {
  const { isDark } = useTheme();
  const { isLoggedIn, userRole, userEmail, userFullName, logout } = useAuth();
  const navigate = useNavigate();
  
  // State management
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Data state
  const [featuredVenues, setFeaturedVenues] = useState([]);
  const [popularSports, setPopularSports] = useState([]);
  const [popularVenues, setPopularVenues] = useState([]);
  
  // Check authentication on mount
  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    
    if (userRole !== 'user') {
      navigate('/');
      return;
    }
    
    loadHomeData();
  }, [isLoggedIn, userRole, navigate]);
  
  // Load home page data
  const loadHomeData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Load all data in parallel
      const [homeData, venuesData, sportsData] = await Promise.all([
        homeService.getHomeData(),
        homeService.getPopularVenues(),
        homeService.getPopularSports()
      ]);
      
      setFeaturedVenues(homeData.featured_venues || []);
      setPopularSports(homeData.popular_sports || []);
      setPopularVenues(venuesData.venues || []);
      
    } catch (err) {
      console.error('Error loading home data:', err);
      setError('Failed to load home data. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  // Get sport icon
  const getSportIcon = (sport) => {
    const sportIcons = {
      'Basketball': '🏀',
      'Tennis': '🎾',
      'Soccer': '⚽',
      'Volleyball': '🏐',
      'Badminton': '🏸',
      'Table Tennis': '🏓',
      'default': '⚽'
    };
    return sportIcons[sport] || sportIcons.default;
  };
  
  // Format price
  const formatPrice = (price) => {
    return `$${parseFloat(price).toFixed(2)}`;
  };
  
  if (loading) {
    return (
      <div className={`home-page ${isDark ? 'dark' : 'light'}`}>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className={`home-page ${isDark ? 'dark' : 'light'}`}>
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h3>Error Loading Dashboard</h3>
          <p>{error}</p>
          <button onClick={loadHomeData} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className={`home-page ${isDark ? 'dark' : 'light'}`}>
      <div className="home-container">
        {/* Welcome Header */}
        <div className="welcome-header">
          <div className="welcome-content">
            <h1 className="welcome-title">
              Welcome back, {userFullName || 'Sports Enthusiast'}! 🏃‍♂️
            </h1>
            <p className="welcome-subtitle">
              Ready to book your next game? Discover amazing venues and sports facilities.
            </p>
            <div className="welcome-actions">
              <button onClick={() => navigate('/venues')} className="primary-btn">
                Browse Venues
              </button>
              <button onClick={() => navigate('/discover')} className="secondary-btn">
                Discover Sports
              </button>
            </div>
          </div>
          <div className="welcome-actions-right">
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
        
        {/* Featured Venues Section */}
        <div className="section-container">
          <div className="section-header">
            <h2>Featured Venues</h2>
            <p>Premium sports facilities handpicked for you</p>
          </div>
          
          <div className="venues-grid">
            {featuredVenues.length === 0 ? (
              <div className="no-data">
                <div className="no-data-icon">🏟️</div>
                <h3>No Featured Venues</h3>
                <p>Check back later for featured venues</p>
              </div>
            ) : (
              featuredVenues.map((venue) => (
                <div key={venue.id} className="venue-card featured">
                  <div className="venue-image">
                    <div className="venue-placeholder">
                      {venue.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="featured-badge">Featured</div>
                  </div>
                  
                  <div className="venue-content">
                    <h3 className="venue-name">{venue.name}</h3>
                    <p className="venue-description">{venue.description}</p>
                    <p className="venue-location">📍 {venue.short_location}</p>
                    
                    <div className="venue-stats">
                      <div className="venue-rating">
                        <span className="rating-stars">⭐</span>
                        <span className="rating-value">{venue.average_rating}</span>
                        <span className="rating-count">({venue.total_reviews} reviews)</span>
                      </div>
                    </div>
                    
                    <div className="venue-sports">
                      {venue.sports.slice(0, 3).map((sport, index) => (
                        <span key={index} className="sport-tag">
                          {getSportIcon(sport)} {sport}
                        </span>
                      ))}
                      {venue.sports.length > 3 && (
                        <span className="sport-tag more">+{venue.sports.length - 3} more</span>
                      )}
                    </div>
                    
                    <button 
                      onClick={() => navigate(`/venue/${venue.id}`)}
                      className="view-venue-btn"
                    >
                      View Venue
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        
        {/* Popular Sports Section */}
        <div className="section-container">
          <div className="section-header">
            <h2>Popular Sports</h2>
            <p>Most booked sports in your area</p>
          </div>
          
          <div className="sports-grid">
            {popularSports.length === 0 ? (
              <div className="no-data">
                <div className="no-data-icon">🏆</div>
                <h3>No Sports Data</h3>
                <p>Check back later for popular sports</p>
              </div>
            ) : (
              popularSports.map((sport, index) => (
                <div key={index} className="sport-card">
                  <div className="sport-icon">
                    {getSportIcon(sport.sport)}
                  </div>
                  <div className="sport-info">
                    <h3 className="sport-name">{sport.sport}</h3>
                    <p className="sport-bookings">{sport.booking_count} bookings</p>
                  </div>
                  <div className="sport-rank">
                    #{index + 1}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        
        {/* Popular Venues Section */}
        <div className="section-container">
          <div className="section-header">
            <h2>Popular Venues</h2>
            <p>Highly rated venues loved by players</p>
          </div>
          
          <div className="venues-grid">
            {popularVenues.length === 0 ? (
              <div className="no-data">
                <div className="no-data-icon">🏟️</div>
                <h3>No Popular Venues</h3>
                <p>Check back later for popular venues</p>
              </div>
            ) : (
              popularVenues.map((venue) => (
                <div key={venue.id} className="venue-card">
                  <div className="venue-image">
                    <div className="venue-placeholder">
                      {venue.name.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  
                  <div className="venue-content">
                    <h3 className="venue-name">{venue.name}</h3>
                    <p className="venue-description">{venue.description}</p>
                    <p className="venue-location">📍 {venue.short_location}</p>
                    
                    <div className="venue-stats">
                      <div className="venue-rating">
                        <span className="rating-stars">⭐</span>
                        <span className="rating-value">{venue.average_rating}</span>
                        <span className="rating-count">({venue.total_reviews} reviews)</span>
                      </div>
                      <div className="venue-bookings">
                        <span className="bookings-icon">📅</span>
                        <span className="bookings-count">{venue.total_bookings} bookings</span>
                      </div>
                    </div>
                    
                    <div className="venue-sports">
                      {venue.sports.slice(0, 3).map((sport, index) => (
                        <span key={index} className="sport-tag">
                          {getSportIcon(sport)} {sport}
                        </span>
                      ))}
                      {venue.sports.length > 3 && (
                        <span className="sport-tag more">+{venue.sports.length - 3} more</span>
                      )}
                    </div>
                    
                    <button 
                      onClick={() => navigate(`/venue/${venue.id}`)}
                      className="view-venue-btn"
                    >
                      View Venue
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="quick-actions">
          <div className="action-card">
            <div className="action-icon">📅</div>
            <h3>View Bookings</h3>
            <p>Check your upcoming and past bookings</p>
            <button onClick={() => navigate('/profile')} className="action-btn">
              Go to Profile
            </button>
          </div>
          
          <div className="action-card">
            <div className="action-icon">🔍</div>
            <h3>Search Venues</h3>
            <p>Find the perfect venue for your sport</p>
            <button onClick={() => navigate('/venues')} className="action-btn">
              Browse Venues
            </button>
          </div>
          
          <div className="action-card">
            <div className="action-icon">🎯</div>
            <h3>Discover Sports</h3>
            <p>Explore different sports and activities</p>
            <button onClick={() => navigate('/discover')} className="action-btn">
              Discover
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
