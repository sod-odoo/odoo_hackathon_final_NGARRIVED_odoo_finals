import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { getSportIcon } from '../utils/bookingUtils';
import './Discover.css';

const Discover = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { isLoggedIn, userRole, userEmail, userFullName, logout } = useAuth();
  
  // State management
  const [loading, setLoading] = useState(false);
  const [selectedSport, setSelectedSport] = useState(null);
  
  // Sports data
  const sports = [
    {
      id: 'tennis',
      name: 'Tennis',
      description: 'Classic racquet sport for singles or doubles play',
      difficulty: 'Intermediate',
      equipment: 'Tennis racquet, tennis balls',
      benefits: ['Cardiovascular fitness', 'Hand-eye coordination', 'Strategy and focus'],
      image: '/tennis-court.jpg'
    },
    {
      id: 'basketball',
      name: 'Basketball',
      description: 'Fast-paced team sport with high energy gameplay',
      difficulty: 'Beginner',
      equipment: 'Basketball, basketball court',
      benefits: ['Teamwork', 'Agility', 'Endurance'],
      image: '/basketball-court.jpg'
    },
    {
      id: 'badminton',
      name: 'Badminton',
      description: 'Lightweight racquet sport perfect for all ages',
      difficulty: 'Beginner',
      equipment: 'Badminton racquet, shuttlecock',
      benefits: ['Quick reflexes', 'Flexibility', 'Social play'],
      image: '/badminton-court.jpg'
    },
    {
      id: 'football',
      name: 'Football (Soccer)',
      description: 'World\'s most popular sport for team competition',
      difficulty: 'Beginner',
      equipment: 'Football, football field',
      benefits: ['Team coordination', 'Stamina', 'Technical skills'],
      image: '/football-field.jpg'
    },
    {
      id: 'volleyball',
      name: 'Volleyball',
      description: 'Net sport combining power and precision',
      difficulty: 'Intermediate',
      equipment: 'Volleyball, volleyball net',
      benefits: ['Upper body strength', 'Timing', 'Communication'],
      image: '/volleyball-court.jpg'
    },
    {
      id: 'table-tennis',
      name: 'Table Tennis',
      description: 'Fast indoor sport requiring quick reactions',
      difficulty: 'Beginner',
      equipment: 'Table tennis paddle, table tennis balls',
      benefits: ['Reaction time', 'Concentration', 'Indoor activity'],
      image: '/table-tennis.jpg'
    },
    {
      id: 'squash',
      name: 'Squash',
      description: 'High-intensity racquet sport in enclosed court',
      difficulty: 'Advanced',
      equipment: 'Squash racquet, squash ball',
      benefits: ['Cardiovascular fitness', 'Strength', 'Mental focus'],
      image: '/squash-court.jpg'
    },
    {
      id: 'cricket',
      name: 'Cricket',
      description: 'Strategic team sport with bat and ball',
      difficulty: 'Intermediate',
      equipment: 'Cricket bat, cricket ball, cricket field',
      benefits: ['Strategy', 'Patience', 'Team coordination'],
      image: '/cricket-field.jpg'
    }
  ];
  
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
  }, [isLoggedIn, userRole, navigate]);
  
  // Handle sport selection
  const handleSportSelect = (sport) => {
    setSelectedSport(sport);
  };
  
  // Handle venue search for selected sport
  const handleFindVenues = () => {
    if (selectedSport) {
      navigate(`/venues?sport=${selectedSport.id}`);
    }
  };
  
  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  
  return (
    <div className={`discover-page ${isDark ? 'dark' : 'light'}`}>
      <div className="page-wrapper">
        {/* Header */}
        <div className="page-header">
          <h1>Discover Sports</h1>
          <p>Explore different sports and find the perfect activity for you</p>
        </div>

        {/* Sports Grid */}
        <div className="sports-grid">
          {sports.map((sport) => (
            <div 
              key={sport.id} 
              className={`sport-card ${selectedSport?.id === sport.id ? 'selected' : ''}`}
              onClick={() => handleSportSelect(sport)}
            >
              <div className="sport-image">
                <div className="sport-icon">{getSportIcon(sport.name)}</div>
                <div className="sport-overlay">
                  <span className="difficulty-badge">{sport.difficulty}</span>
                </div>
              </div>
              
              <div className="sport-content">
                <h3 className="sport-name">{sport.name}</h3>
                <p className="sport-description">{sport.description}</p>
                
                <div className="sport-details">
                  <div className="detail-item">
                    <span className="detail-label">Equipment:</span>
                    <span className="detail-value">{sport.equipment}</span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="detail-label">Benefits:</span>
                    <div className="benefits-list">
                      {sport.benefits.map((benefit, index) => (
                        <span key={index} className="benefit-tag">{benefit}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Sport Actions */}
        {selectedSport && (
          <div className="selected-sport-actions">
            <div className="selected-sport-info">
              <h2>Ready to play {selectedSport.name}?</h2>
              <p>Find venues and book courts for {selectedSport.name.toLowerCase()}</p>
            </div>
            
            <div className="action-buttons">
              <button onClick={handleFindVenues} className="btn btn-primary">
                🏟️ Find {selectedSport.name} Venues
              </button>
              <button onClick={() => setSelectedSport(null)} className="btn btn-secondary">
                Choose Different Sport
              </button>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="action-buttons">
            <Link to="/venues" className="btn btn-primary">
              🏟️ Browse All Venues
            </Link>
            <Link to="/bookings" className="btn btn-secondary">
              📅 My Bookings
            </Link>
            <Link to="/profile" className="btn btn-secondary">
              👤 View Profile
            </Link>
            <button onClick={handleLogout} className="btn btn-danger">
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Discover;
