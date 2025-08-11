import React from 'react';
import { useParams } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const VenueDetails = () => {
  const { id } = useParams();
  const { isDark } = useTheme();

  return (
    <div className={`page ${isDark ? 'dark' : 'light'}`}>
      <div className="page-wrapper">
        <div className="layout-content-container">
          <h1>Venue Details</h1>
          <p>Details for venue ID: {id}</p>
          <div className="card">
            <p>This page will show detailed information about a specific venue including amenities, pricing, and booking options.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VenueDetails;
