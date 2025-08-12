import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import profileService from '../services/profileService';
import './Bookings.css';

const Bookings = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { isLoggedIn, userRole } = useAuth();

  // State for bookings data
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for filters
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedSport, setSelectedSport] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [bookingsPerPage] = useState(10);

  // Available statuses and sports
  const statuses = [
    { id: 'all', name: 'All Bookings', color: '#6b7280' },
    { id: 'upcoming', name: 'Upcoming', color: '#10b981' },
    { id: 'past', name: 'Past', color: '#6b7280' },
    { id: 'cancelled', name: 'Cancelled', color: '#ef4444' },
    { id: 'completed', name: 'Completed', color: '#3b82f6' }
  ];

  const sports = [
    { id: 'basketball', name: 'Basketball', icon: '🏀' },
    { id: 'football', name: 'Football', icon: '⚽' },
    { id: 'tennis', name: 'Tennis', icon: '🎾' },
    { id: 'badminton', name: 'Badminton', icon: '🏸' },
    { id: 'table-tennis', name: 'Table Tennis', icon: '🏓' },
    { id: 'volleyball', name: 'Volleyball', icon: '🏐' },
    { id: 'cricket', name: 'Cricket', icon: '🏏' },
    { id: 'swimming', name: 'Swimming', icon: '🏊' }
  ];

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    
    if (userRole !== 'user') {
      navigate('/');
      return;
    }
    
    loadBookings();
  }, [isLoggedIn, userRole, navigate]);

  useEffect(() => {
    loadBookings();
  }, [currentPage, selectedStatus, selectedSport, dateFilter]);

  const loadBookings = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await profileService.getUserBookings(selectedStatus, currentPage, bookingsPerPage);
      
      if (response.success) {
        let filteredData = response.bookings || [];
        
        // Apply additional filters
        if (selectedSport) {
          filteredData = filteredData.filter(booking => 
            booking.sport && booking.sport.toLowerCase() === selectedSport.toLowerCase()
          );
        }
        
        if (dateFilter) {
          const filterDate = new Date(dateFilter);
          filteredData = filteredData.filter(booking => {
            const bookingDate = new Date(booking.booking_date);
            return bookingDate.toDateString() === filterDate.toDateString();
          });
        }
        
        setBookings(response.bookings || []);
        setFilteredBookings(filteredData);
        setTotalPages(Math.ceil((response.total || 0) / bookingsPerPage));
      } else {
        setError(response.message || 'Failed to load bookings');
      }
    } catch (err) {
      console.error('Error loading bookings:', err);
      setError('Failed to load bookings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filterType, value) => {
    switch (filterType) {
      case 'status':
        setSelectedStatus(value);
        break;
      case 'sport':
        setSelectedSport(value);
        break;
      case 'date':
        setDateFilter(value);
        break;
      default:
        break;
    }
    setCurrentPage(1); // Reset to first page when filters change
  };

  const clearFilters = () => {
    setSelectedStatus('all');
    setSelectedSport('');
    setDateFilter('');
    setCurrentPage(1);
  };

  const getStatusColor = (status) => {
    const statusObj = statuses.find(s => s.id === status);
    return statusObj ? statusObj.color : '#6b7280';
  };

  const getStatusName = (status) => {
    const statusObj = statuses.find(s => s.id === status);
    return statusObj ? statusObj.name : status;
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

  const handleBookingAction = (bookingId, action) => {
    // Handle booking actions like cancel, reschedule, etc.
    console.log(`${action} booking:`, bookingId);
    // TODO: Implement booking actions
  };

  const renderBookingCard = (booking) => (
    <div 
      key={booking.id} 
      className={`booking-card ${isDark ? 'dark' : ''}`}
    >
      <div className="booking-header">
        <div className="booking-id">
          <span className="id-label">Booking #</span>
          <span className="id-value">{booking.id}</span>
        </div>
        <div 
          className="booking-status"
          style={{ backgroundColor: getStatusColor(booking.status) }}
        >
          {getStatusName(booking.status)}
        </div>
      </div>
      
      <div className="booking-content">
        <div className="venue-info">
          <h3 className="venue-name">{booking.venue_name || 'Venue Name'}</h3>
          <p className="venue-location">{booking.venue_location || 'Location'}</p>
        </div>
        
        <div className="booking-details">
          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">Sport:</span>
              <span className="detail-value">
                {sports.find(s => s.id === booking.sport)?.icon || '⚽'} {booking.sport || 'Sport'}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Court:</span>
              <span className="detail-value">{booking.court_name || 'Court Name'}</span>
            </div>
          </div>
          
          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">Date:</span>
              <span className="detail-value">{formatDate(booking.booking_date)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Time:</span>
              <span className="detail-value">
                {formatTime(booking.start_time)} - {formatTime(booking.end_time)}
              </span>
            </div>
          </div>
          
          <div className="detail-row">
            <div className="detail-item">
              <span className="detail-label">Duration:</span>
              <span className="detail-value">{booking.duration || 1} hour(s)</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Total:</span>
              <span className="detail-value price">₹{booking.total_amount || 0}</span>
            </div>
          </div>
        </div>
        
        <div className="booking-actions">
          {booking.status === 'upcoming' && (
            <>
              <button 
                className="action-btn reschedule-btn"
                onClick={() => handleBookingAction(booking.id, 'reschedule')}
              >
                Reschedule
              </button>
              <button 
                className="action-btn cancel-btn"
                onClick={() => handleBookingAction(booking.id, 'cancel')}
              >
                Cancel
              </button>
            </>
          )}
          
          {booking.status === 'completed' && (
            <button 
              className="action-btn review-btn"
              onClick={() => navigate(`/venue/${booking.venue_id}/review`)}
            >
              Write Review
            </button>
          )}
          
          <button 
            className="action-btn details-btn"
            onClick={() => navigate(`/booking/${booking.id}`)}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );

  if (loading && bookings.length === 0) {
    return (
      <div className={`bookings-page ${isDark ? 'dark' : ''}`}>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bookings-page ${isDark ? 'dark' : ''}`}>
      <div className="bookings-container">
        {/* Header Section */}
        <div className="bookings-header">
          <div className="header-content">
            <h1>My Bookings</h1>
            <p>Manage and track all your sports facility bookings</p>
          </div>
          
          <button 
            className="new-booking-btn"
            onClick={() => navigate('/venues')}
          >
            🏟️ Book New Venue
          </button>
        </div>

        {/* Filters Section */}
        <div className="filters-section">
          <div className="filters-row">
            <div className="filter-group">
              <label>Status</label>
              <select 
                value={selectedStatus} 
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="filter-select"
              >
                {statuses.map(status => (
                  <option key={status.id} value={status.id}>
                    {status.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Sport</label>
              <select 
                value={selectedSport} 
                onChange={(e) => handleFilterChange('sport', e.target.value)}
                className="filter-select"
              >
                <option value="">All Sports</option>
                {sports.map(sport => (
                  <option key={sport.id} value={sport.id}>
                    {sport.icon} {sport.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Date</label>
              <input 
                type="date" 
                value={dateFilter} 
                onChange={(e) => handleFilterChange('date', e.target.value)}
                className="filter-input"
              />
            </div>
          </div>

          <button onClick={clearFilters} className="clear-filters-btn">
            Clear Filters
          </button>
        </div>

        {/* Results Section */}
        <div className="results-section">
          <div className="results-header">
            <h2>
              {filteredBookings.length > 0 
                ? `${filteredBookings.length} Bookings Found`
                : 'No Bookings Found'
              }
            </h2>
            {selectedStatus !== 'all' && (
              <p className="active-filter">
                Showing: <strong>{getStatusName(selectedStatus)}</strong>
              </p>
            )}
          </div>

          {error && (
            <div className="error-message">
              <p>{error}</p>
              <button onClick={loadBookings} className="retry-btn">
                Try Again
              </button>
            </div>
          )}

          {filteredBookings.length === 0 && !loading && !error && (
            <div className="no-bookings">
              <div className="no-bookings-icon">📅</div>
              <h3>No bookings found</h3>
              <p>Try adjusting your filters or make your first booking!</p>
              <button 
                onClick={() => navigate('/venues')} 
                className="browse-venues-btn"
              >
                Browse Venues
              </button>
            </div>
          )}

          {/* Bookings List */}
          <div className="bookings-list">
            {filteredBookings.map(renderBookingCard)}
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

export default Bookings;
