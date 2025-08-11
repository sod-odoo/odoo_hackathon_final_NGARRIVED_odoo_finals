import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import VenueCard from '../components/VenueCard';
import { facilitiesAPI } from '../services/api';
import './Venues.css';

const Venues = () => {
  const { isDark } = useTheme();
  const [venues, setVenues] = useState([]);
  const [filteredVenues, setFilteredVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    sport: 'all',
    location: 'all',
    minPrice: '',
    maxPrice: '',
    minRating: ''
  });
  const [sortBy, setSortBy] = useState('name');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const venuesPerPage = 6;

  // Get unique locations from venues
  const locations = [...new Set(venues.map(venue => venue.location))];

  // Load venues from API
  useEffect(() => {
    const loadVenues = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await facilitiesAPI.getAll();
        setVenues(data);
        setFilteredVenues(data);
      } catch (error) {
        setError(error.message);
        console.error('Error loading venues:', error);
      } finally {
        setLoading(false);
      }
    };

    loadVenues();
  }, []);

  // Filter and search venues
  useEffect(() => {
    let result = [...venues];

    // Apply search
    if (searchTerm.trim()) {
      result = result.filter(venue =>
        venue.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        venue.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        venue.sports.some(sport => sport.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply filters
    if (filters.sport !== 'all') {
      result = result.filter(venue => 
        venue.sports.some(sport => sport.toLowerCase() === filters.sport.toLowerCase())
      );
    }

    if (filters.location !== 'all') {
      result = result.filter(venue => venue.location === filters.location);
    }

    if (filters.minPrice) {
      result = result.filter(venue => venue.starting_price >= parseFloat(filters.minPrice));
    }

    if (filters.maxPrice) {
      result = result.filter(venue => venue.starting_price <= parseFloat(filters.maxPrice));
    }

    if (filters.minRating) {
      result = result.filter(venue => venue.rating >= parseFloat(filters.minRating));
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.startingPrice - b.startingPrice);
        break;
      case 'price-high':
        result.sort((a, b) => b.startingPrice - a.startingPrice);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
      default:
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    setFilteredVenues(result);
    setCurrentPage(1);
  }, [venues, searchTerm, filters, sortBy]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      sport: 'all',
      location: 'all',
      minPrice: '',
      maxPrice: '',
      minRating: ''
    });
    setSearchTerm('');
  };

  // Pagination
  const indexOfLastVenue = currentPage * venuesPerPage;
  const indexOfFirstVenue = indexOfLastVenue - venuesPerPage;
  const currentVenues = filteredVenues.slice(indexOfFirstVenue, indexOfLastVenue);
  const totalPages = Math.ceil(filteredVenues.length / venuesPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`venues-page ${isDark ? 'dark' : 'light'}`}>
      <div className="page-wrapper">
        <div className="venues-container">
          {/* Header */}
          <div className="venues-header">
            <div className="header-content">
              <h1>Find Sports Venues</h1>
              <p>Discover and book courts at the best sports facilities in your area</p>
            </div>
            <div className="header-stats">
              <span className="stat-item">
                <strong>{filteredVenues.length}</strong> venues found
              </span>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="search-filter-section">
            {/* Search Bar */}
            <div className="search-container">
              <div className="search-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search venues, sports, or locations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              {searchTerm && (
                <button 
                  className="clear-search"
                  onClick={() => setSearchTerm('')}
                >
                  ×
                </button>
              )}
            </div>

            {/* Filter Toggle & Sort */}
            <div className="filter-controls">
              <button 
                className="filter-toggle"
                onClick={() => setShowFilters(!showFilters)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/>
                </svg>
                Filters
                {(filters.sport !== 'all' || filters.location !== 'all' || filters.minPrice || filters.maxPrice || filters.minRating) && (
                  <span className="filter-indicator">•</span>
                )}
              </button>

              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="filters-panel">
              <div className="filters-grid">
                <div className="filter-group">
                  <label>Sport</label>
                  <select 
                    value={filters.sport}
                    onChange={(e) => handleFilterChange('sport', e.target.value)}
                  >
                    <option value="all">All Sports</option>
                    {['Badminton', 'Tennis', 'Basketball', 'Volleyball', 'Football', 'Cricket'].map(sport => (
                      <option key={sport} value={sport}>
                        {sport}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label>Location</label>
                  <select 
                    value={filters.location}
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                  >
                    <option value="all">All Locations</option>
                    {locations.map(location => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label>Min Price ($/hr)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  />
                </div>

                <div className="filter-group">
                  <label>Max Price ($/hr)</label>
                  <input
                    type="number"
                    placeholder="100"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  />
                </div>

                <div className="filter-group">
                  <label>Min Rating</label>
                  <select 
                    value={filters.minRating}
                    onChange={(e) => handleFilterChange('minRating', e.target.value)}
                  >
                    <option value="">Any Rating</option>
                    <option value="4.5">4.5+ Stars</option>
                    <option value="4.0">4.0+ Stars</option>
                    <option value="3.5">3.5+ Stars</option>
                  </select>
                </div>

                <div className="filter-actions">
                  <button className="btn btn-secondary" onClick={clearFilters}>
                    Clear All
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          <div className="venues-results">
            {loading ? (
              <div className="loading-state">
                <div className="loading-spinner"></div>
                <p>Loading venues...</p>
              </div>
            ) : error ? (
              <div className="error-state">
                <div className="error-icon">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3>Error loading venues</h3>
                <p>{error}</p>
                <button className="btn btn-primary" onClick={() => window.location.reload()}>
                  Try Again
                </button>
              </div>
            ) : currentVenues.length > 0 ? (
              <>
                <div className="venues-grid">
                  {currentVenues.map(venue => (
                    <VenueCard key={venue.id} venue={venue} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="pagination">
                    <button 
                      className="pagination-btn"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
                      </svg>
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button
                        key={page}
                        className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                        onClick={() => handlePageChange(page)}
                      >
                        {page}
                      </button>
                    ))}

                    <button 
                      className="pagination-btn"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                      </svg>
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="no-results">
                <div className="no-results-icon">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h3>No venues found</h3>
                <p>Try adjusting your search or filters to find more venues.</p>
                <button className="btn btn-primary" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Venues;
