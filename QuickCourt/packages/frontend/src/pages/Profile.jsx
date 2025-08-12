import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import profileService from '../services/profileService';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { isLoggedIn, userRole, user } = useAuth();

  // State for profile data
  const [userProfile, setUserProfile] = useState({});
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for active tab
  const [activeTab, setActiveTab] = useState('all');

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [bookingsPerPage] = useState(6);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    
    if (userRole !== 'user') {
      navigate('/');
      return;
    }
    
    loadProfileData();
  }, [isLoggedIn, userRole, navigate]);

  useEffect(() => {
    loadBookings();
  }, [activeTab, currentPage]);

  const loadProfileData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [profileData, bookingsData] = await Promise.all([
        profileService.getUserProfile(),
        profileService.getUserBookings(activeTab, currentPage, bookingsPerPage)
      ]);
      
      if (profileData.success) {
        setUserProfile(profileData.user || {});
      }
      
      if (bookingsData.success) {
        setBookings(bookingsData.bookings || []);
        setTotalPages(Math.ceil((bookingsData.total || 0) / bookingsPerPage));
      }
    } catch (err) {
      console.error('Error loading profile data:', err);
      setError('Failed to load profile data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const loadBookings = async () => {
    try {
      const response = await profileService.getUserBookings(activeTab, currentPage, bookingsPerPage);
      
      if (response.success) {
        setBookings(response.bookings || []);
        setTotalPages(Math.ceil((response.total || 0) / bookingsPerPage));
      }
    } catch (err) {
      console.error('Error loading bookings:', err);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const handleEditProfile = () => {
    navigate('/edit-profile');
  };

  const handlePasswordChange = () => {
    navigate('/change-password');
  };

  const getStatusColor = (status) => {
    const statusColors = {
      'upcoming': '#10b981',
      'past': '#6b7280',
      'cancelled': '#ef4444',
      'completed': '#3b82f6'
    };
    return statusColors[status] || '#6b7280';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return timeString ? timeString.substring(0, 5) : '';
  };

  const getBookingStats = () => {
    const stats = {
      total: bookings.length,
      upcoming: bookings.filter(b => b.status === 'upcoming').length,
      completed: bookings.filter(b => b.status === 'completed').length,
      cancelled: bookings.filter(b => b.status === 'cancelled').length
    };
    return stats;
  };

  const renderBookingCard = (booking) => (
    <div 
      key={booking.id} 
      className={`booking-card ${isDark ? 'dark' : ''}`}
    >
      <div className="booking-header">
        <div className="booking-status" style={{ backgroundColor: getStatusColor(booking.status) }}>
          {booking.status}
        </div>
        <div className="booking-date">{formatDate(booking.booking_date)}</div>
      </div>
      
      <div className="booking-content">
        <h3 className="venue-name">{booking.venue_name || 'Venue Name'}</h3>
        <p className="venue-location">{booking.venue_location || 'Location'}</p>
        
        <div className="booking-details">
          <div className="detail-item">
            <span className="detail-label">Sport:</span>
            <span className="detail-value">{booking.sport || 'Sport'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Time:</span>
            <span className="detail-value">
              {formatTime(booking.start_time)} - {formatTime(booking.end_time)}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Total:</span>
            <span className="detail-value price">₹{booking.total_amount || 0}</span>
          </div>
        </div>
        
        <div className="booking-actions">
          <button 
            className="view-details-btn"
            onClick={() => navigate(`/booking/${booking.id}`)}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );

  if (loading && !userProfile.id) {
    return (
      <div className={`profile-page ${isDark ? 'dark' : ''}`}>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`profile-page ${isDark ? 'dark' : ''}`}>
      <div className="profile-container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            <div className="avatar-placeholder">
              {userProfile.first_name ? userProfile.first_name.charAt(0).toUpperCase() : 'U'}
            </div>
          </div>
          
          <div className="profile-info">
            <h1>{userProfile.first_name ? `${userProfile.first_name} ${userProfile.last_name || ''}` : 'User Profile'}</h1>
            <p className="user-email">{userProfile.email || user?.email || 'user@example.com'}</p>
            <p className="user-role">Sports Enthusiast</p>
          </div>
          
          <div className="profile-actions">
            <button onClick={handleEditProfile} className="edit-profile-btn">
              Edit Profile
            </button>
            <button onClick={handlePasswordChange} className="change-password-btn">
              Change Password
            </button>
          </div>
        </div>

        {/* Profile Stats */}
        <div className="profile-stats">
          {(() => {
            const stats = getBookingStats();
            return (
              <>
                <div className="stat-card">
                  <div className="stat-number">{stats.total}</div>
                  <div className="stat-label">Total Bookings</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">{stats.upcoming}</div>
                  <div className="stat-label">Upcoming</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">{stats.completed}</div>
                  <div className="stat-label">Completed</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">{stats.cancelled}</div>
                  <div className="stat-label">Cancelled</div>
                </div>
              </>
            );
          })()}
        </div>

        {/* Bookings Section */}
        <div className="bookings-section">
          <div className="section-header">
            <h2>My Bookings</h2>
            <button 
              onClick={() => navigate('/venues')} 
              className="browse-venues-btn"
            >
              Browse Venues
            </button>
          </div>

          {/* Tabs */}
          <div className="booking-tabs">
            {['all', 'upcoming', 'past', 'cancelled'].map(tab => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => handleTabChange(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {error && (
            <div className="error-message">
              <p>{error}</p>
              <button onClick={loadProfileData} className="retry-btn">
                Try Again
              </button>
            </div>
          )}

          {bookings.length === 0 && !loading && (
            <div className="no-bookings">
              <div className="no-bookings-icon">📅</div>
              <h3>No {activeTab === 'all' ? '' : activeTab} bookings found</h3>
              <p>Start your sports journey by booking your first venue!</p>
              <button 
                onClick={() => navigate('/venues')} 
                className="browse-venues-btn"
              >
                Browse Venues
              </button>
            </div>
          )}

          {/* Bookings Grid */}
          <div className="bookings-grid">
            {bookings.map(renderBookingCard)}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="pagination-btn"
              >
                Previous
              </button>
              
              <div className="page-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`page-number ${currentPage === page ? 'active' : ''}`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              
              <button 
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="pagination-btn"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
