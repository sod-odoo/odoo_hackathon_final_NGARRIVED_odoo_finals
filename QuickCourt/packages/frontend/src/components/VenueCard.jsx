import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import './VenueCard.css';

const VenueCard = ({ venue }) => {
  const { isDark } = useTheme();

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FFD700">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <svg key="half" width="16" height="16" viewBox="0 0 24 24" fill="#FFD700">
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor="#FFD700"/>
              <stop offset="50%" stopColor="#E5E5E5"/>
            </linearGradient>
          </defs>
          <path fill="url(#half)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} width="16" height="16" viewBox="0 0 24 24" fill="#E5E5E5">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      );
    }

    return stars;
  };

  return (
    <div className={`venue-card ${isDark ? 'dark' : 'light'}`}>
      <Link to={`/venue/${venue.id}`} className="venue-card-link">
        {/* Image Section */}
        <div className="venue-image">
          <img 
            src={venue.images[0]} 
            alt={venue.name}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x200?text=No+Image';
            }}
          />
          {venue.featured && (
            <span className="featured-badge">Featured</span>
          )}
          <div className="sports-tags">
            {venue.sports.slice(0, 2).map((sport, index) => (
              <span key={index} className="sport-tag">
                {sport}
              </span>
            ))}
            {venue.sports.length > 2 && (
              <span className="sport-tag more">
                +{venue.sports.length - 2}
              </span>
            )}
          </div>
        </div>

        {/* Content Section */}
        <div className="venue-content">
          <div className="venue-header">
            <h3 className="venue-name">{venue.name}</h3>
                      <div className="venue-location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <span>{venue.location || venue.shortLocation}</span>
          </div>
          </div>

          <div className="venue-rating">
            <div className="stars">
              {renderStars(venue.rating || 0)}
            </div>
            <span className="rating-text">
              {venue.rating || 0} ({venue.review_count || 0} reviews)
            </span>
          </div>

          <div className="venue-sports">
            <span className="sports-label">Sports:</span>
            <span className="sports-list">
              {venue.sports.join(', ')}
            </span>
          </div>

          <div className="venue-footer">
            <div className="price">
              <span className="price-label">Starting from</span>
              <span className="price-amount">${venue.starting_price || venue.startingPrice}/hr</span>
            </div>
            <button className="book-now-btn">
              Book Now
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/>
              </svg>
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default VenueCard;
