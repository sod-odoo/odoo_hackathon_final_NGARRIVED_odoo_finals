import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import venueService from '../services/venueService';
import './Venues.css';

const Venues = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isDark } = useTheme();
  const { isLoggedIn } = useAuth();

  // State for venues data
  const [venues, setVenues] = useState([]);
  const [filteredVenues, setFilteredVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for filters
  const [selectedSport, setSelectedSport] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [venuesPerPage] = useState(9);

  // Available sports and locations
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

  const locations = [
    'Downtown', 'North Side', 'South Side', 'East End', 'West End',
    'Central District', 'University Area', 'Business District'
  ];

  useEffect(() => {
    // Get sport filter from URL params
    const sportParam = searchParams.get('sport');
    if (sportParam) {
      setSelectedSport(sportParam);
    }
    
    loadVenues();
  }, [searchParams]);

  useEffect(() => {
    loadVenues();
  }, [currentPage, selectedSport, selectedLocation, priceRange, ratingFilter]);

  const loadVenues = async () => {
    try {
      setLoading(true);
      setError(null);

      // Build filters object
      const filters = {
        sport: selectedSport || undefined,
        location: selectedLocation || undefined,
        price_range: priceRange || undefined,
        rating: ratingFilter || undefined
      };

      const response = await venueService.getVenues(filters, currentPage, venuesPerPage);
      
      if (response.success) {
        setVenues(response.venues || []);
        setFilteredVenues(response.venues || []);
        setTotalPages(Math.ceil((response.total || 0) / venuesPerPage));
      } else {
        setError(response.message || 'Failed to load venues');
      }
    } catch (err) {
      console.error('Error loading venues:', err);
      setError('Failed to load venues. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVenueClick = (venueId) => {
    navigate(`/venue/${venueId}`);
  };

  const handleFilterChange = (filterType, value) => {
    switch (filterType) {
      case 'sport':
        setSelectedSport(value);
        break;
      case 'location':
        setSelectedLocation(value);
        break;
      case 'price':
        setPriceRange(value);
        break;
      case 'rating':
        setRatingFilter(value);
        break;
      default:
        break;
    }
    setCurrentPage(1); // Reset to first page when filters change
  };

  const clearFilters = () => {
    setSelectedSport('');
    setSelectedLocation('');
    setPriceRange('');
    setRatingFilter('');
    setCurrentPage(1);
  };

  const renderVenueCard = (venue) => (
    <div 
      key={venue.id} 
      className={`venue-card ${isDark ? 'dark' : ''}`}
      onClick={() => handleVenueClick(venue.id)}
    >
      <div className="venue-image">
        <img 
          src={venue.image_url || 'https://via.placeholder.com/300x200?text=Venue'} 
          alt={venue.name}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x200?text=Venue';
          }}
        />
        <div className="venue-overlay">
          <div className="venue-rating">
            <span className="rating-stars">{'★'.repeat(Math.floor(venue.rating || 0))}</span>
            <span className="rating-number">{venue.rating || 0}</span>
          </div>
        </div>
      </div>
      
      <div className="venue-content">
        <h3 className="venue-name">{venue.name}</h3>
        <p className="venue-location">{venue.location}</p>
        
        <div className="venue-details">
          <div className="venue-sports">
            {venue.sports && venue.sports.slice(0, 3).map((sport, index) => (
              <span key={index} className="sport-tag">
                {sports.find(s => s.id === sport)?.icon || '⚽'} {sport}
              </span>
            ))}
          </div>
          
          <div className="venue-price">
            <span className="price-amount">₹{venue.price_per_hour || 0}</span>
            <span className="price-unit">/hour</span>
          </div>
        </div>
        
        <div className="venue-actions">
          <button className="view-details-btn">
            View Details
          </button>
          {isLoggedIn && (
            <button className="book-now-btn">
              Book Now
            </button>
          )}
        </div>
      </div>
    </div>
  );

  if (loading && venues.length === 0) {
    return (
      <div className={`venues-page ${isDark ? 'dark' : ''}`}>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading venues...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`venues-page ${isDark ? 'dark' : ''}`}>
      <div className="venues-container">
        {/* Header Section */}
        <div className="venues-header">
          <div className="header-content">
            <h1>Discover Amazing Venues</h1>
            <p>Find and book the perfect sports facility for your next game</p>
          </div>
          
          {isLoggedIn && (
            <button 
              className="add-venue-btn"
              onClick={() => navigate('/add-court')}
            >
              + Add Your Venue
            </button>
          )}
        </div>

        {/* Filters Section */}
        <div className="filters-section">
          <div className="filters-row">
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
              <label>Location</label>
              <select 
                value={selectedLocation} 
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="filter-select"
              >
                <option value="">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Price Range</label>
              <select 
                value={priceRange} 
                onChange={(e) => handleFilterChange('price', e.target.value)}
                className="filter-select"
              >
                <option value="">Any Price</option>
                <option value="0-100">₹0 - ₹100</option>
                <option value="100-200">₹100 - ₹200</option>
                <option value="200-500">₹200 - ₹500</option>
                <option value="500+">₹500+</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Rating</label>
              <select 
                value={ratingFilter} 
                onChange={(e) => handleFilterChange('rating', e.target.value)}
                className="filter-select"
              >
                <option value="">Any Rating</option>
                <option value="4">4+ Stars</option>
                <option value="3">3+ Stars</option>
                <option value="2">2+ Stars</option>
              </select>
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
              {filteredVenues.length > 0 
                ? `${filteredVenues.length} Venues Found`
                : 'No Venues Found'
              }
            </h2>
            {selectedSport && (
              <p className="active-filter">
                Showing venues for: <strong>{sports.find(s => s.id === selectedSport)?.name}</strong>
              </p>
            )}
          </div>

          {error && (
            <div className="error-message">
              <p>{error}</p>
              <button onClick={loadVenues} className="retry-btn">
                Try Again
              </button>
            </div>
          )}

          {filteredVenues.length === 0 && !loading && !error && (
            <div className="no-venues">
              <div className="no-venues-icon">🏟️</div>
              <h3>No venues found</h3>
              <p>Try adjusting your filters or check back later for new venues.</p>
              <button onClick={clearFilters} className="clear-filters-btn">
                Clear All Filters
              </button>
            </div>
          )}

          {/* Venues Grid */}
          <div className="venues-grid">
            {filteredVenues.map(renderVenueCard)}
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

export default Venues;
