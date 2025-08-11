import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { mockVenues } from '../data/mockVenues';
import './FacilityManagement.css';

const FacilityManagement = () => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('details'); // details, courts, availability
  const [facility, setFacility] = useState(mockVenues[0]); // Using first venue as example
  const [editMode, setEditMode] = useState(false);
  const [selectedCourt, setSelectedCourt] = useState(null);

  // Form states
  const [facilityForm, setFacilityForm] = useState({
    name: facility.name,
    description: facility.description,
    address: facility.address,
    sports: facility.sports,
    amenities: facility.amenities,
    openHours: facility.openHours,
    contact: facility.contact
  });

  const [courtForm, setCourtForm] = useState({
    name: '',
    sport: '',
    pricePerHour: 0
  });

  const handleFacilitySubmit = (e) => {
    e.preventDefault();
    // Would handle facility update here
    setEditMode(false);
  };

  const handleCourtSubmit = (e) => {
    e.preventDefault();
    // Would handle court creation/update here
    setSelectedCourt(null);
  };

  const handleImageUpload = (e) => {
    // Would handle image upload here
    console.log('Image upload:', e.target.files);
  };

  const renderDetailsTab = () => (
    <div className="facility-details">
      <div className="details-header">
        <h2>Facility Details</h2>
        <button 
          className="edit-btn"
          onClick={() => setEditMode(!editMode)}
        >
          {editMode ? 'Cancel' : 'Edit Details'}
        </button>
      </div>

      {editMode ? (
        <form onSubmit={handleFacilitySubmit} className="facility-form">
          <div className="form-group">
            <label>Facility Name</label>
            <input
              type="text"
              value={facilityForm.name}
              onChange={(e) => setFacilityForm({...facilityForm, name: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={facilityForm.description}
              onChange={(e) => setFacilityForm({...facilityForm, description: e.target.value})}
              rows={4}
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              value={facilityForm.address}
              onChange={(e) => setFacilityForm({...facilityForm, address: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Sports</label>
            <div className="tags-input">
              {facilityForm.sports.map((sport, index) => (
                <span key={index} className="tag">
                  {sport}
                  <button 
                    type="button"
                    onClick={() => {
                      const newSports = [...facilityForm.sports];
                      newSports.splice(index, 1);
                      setFacilityForm({...facilityForm, sports: newSports});
                    }}
                  >
                    ×
                  </button>
                </span>
              ))}
              <input
                type="text"
                placeholder="Add sport..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.target.value) {
                    e.preventDefault();
                    setFacilityForm({
                      ...facilityForm,
                      sports: [...facilityForm.sports, e.target.value]
                    });
                    e.target.value = '';
                  }
                }}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Amenities</label>
            <div className="tags-input">
              {facilityForm.amenities.map((amenity, index) => (
                <span key={index} className="tag">
                  {amenity}
                  <button 
                    type="button"
                    onClick={() => {
                      const newAmenities = [...facilityForm.amenities];
                      newAmenities.splice(index, 1);
                      setFacilityForm({...facilityForm, amenities: newAmenities});
                    }}
                  >
                    ×
                  </button>
                </span>
              ))}
              <input
                type="text"
                placeholder="Add amenity..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.target.value) {
                    e.preventDefault();
                    setFacilityForm({
                      ...facilityForm,
                      amenities: [...facilityForm.amenities, e.target.value]
                    });
                    e.target.value = '';
                  }
                }}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Operating Hours</label>
            <input
              type="text"
              value={facilityForm.openHours}
              onChange={(e) => setFacilityForm({...facilityForm, openHours: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Contact</label>
            <input
              type="text"
              value={facilityForm.contact}
              onChange={(e) => setFacilityForm({...facilityForm, contact: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Facility Images</label>
            <div className="image-upload">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
              />
              <div className="upload-preview">
                {facility.images.map((image, index) => (
                  <div key={index} className="preview-image">
                    <img src={image} alt={`Facility ${index + 1}`} />
                    <button type="button" className="remove-image">×</button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Save Changes
            </button>
            <button 
              type="button" 
              className="btn-secondary"
              onClick={() => setEditMode(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="facility-info">
          <div className="info-section">
            <h3>Basic Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Facility Name</label>
                <p>{facility.name}</p>
              </div>
              <div className="info-item">
                <label>Address</label>
                <p>{facility.address}</p>
              </div>
              <div className="info-item">
                <label>Contact</label>
                <p>{facility.contact}</p>
              </div>
              <div className="info-item">
                <label>Operating Hours</label>
                <p>{facility.openHours}</p>
              </div>
            </div>
          </div>

          <div className="info-section">
            <h3>Description</h3>
            <p>{facility.description}</p>
          </div>

          <div className="info-section">
            <h3>Sports</h3>
            <div className="tags">
              {facility.sports.map((sport, index) => (
                <span key={index} className="tag">{sport}</span>
              ))}
            </div>
          </div>

          <div className="info-section">
            <h3>Amenities</h3>
            <div className="tags">
              {facility.amenities.map((amenity, index) => (
                <span key={index} className="tag">{amenity}</span>
              ))}
            </div>
          </div>

          <div className="info-section">
            <h3>Facility Images</h3>
            <div className="image-gallery">
              {facility.images.map((image, index) => (
                <div key={index} className="gallery-image">
                  <img src={image} alt={`Facility ${index + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderCourtsTab = () => (
    <div className="courts-management">
      <div className="courts-header">
        <h2>Court Management</h2>
        <button 
          className="add-btn"
          onClick={() => setSelectedCourt({})}
        >
          Add New Court
        </button>
      </div>

      {selectedCourt ? (
        <form onSubmit={handleCourtSubmit} className="court-form">
          <div className="form-group">
            <label>Court Name</label>
            <input
              type="text"
              value={courtForm.name}
              onChange={(e) => setCourtForm({...courtForm, name: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Sport Type</label>
            <select
              value={courtForm.sport}
              onChange={(e) => setCourtForm({...courtForm, sport: e.target.value})}
            >
              <option value="">Select Sport</option>
              {facility.sports.map((sport, index) => (
                <option key={index} value={sport}>{sport}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Price per Hour ($)</label>
            <input
              type="number"
              value={courtForm.pricePerHour}
              onChange={(e) => setCourtForm({...courtForm, pricePerHour: parseFloat(e.target.value)})}
              min="0"
              step="0.01"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {selectedCourt.id ? 'Update Court' : 'Add Court'}
            </button>
            <button 
              type="button" 
              className="btn-secondary"
              onClick={() => setSelectedCourt(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="courts-grid">
          {facility.courts.map(court => (
            <div key={court.id} className="court-card">
              <div className="court-info">
                <h3>{court.name}</h3>
                <p>{court.sport}</p>
                <p className="price">${court.pricePerHour}/hr</p>
              </div>
              <div className="court-actions">
                <button 
                  className="edit-btn"
                  onClick={() => {
                    setCourtForm(court);
                    setSelectedCourt(court);
                  }}
                >
                  Edit
                </button>
                <button className="delete-btn">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderAvailabilityTab = () => (
    <div className="availability-management">
      <div className="availability-header">
        <h2>Time Slot Management</h2>
      </div>

      <div className="calendar-container">
        {/* Would implement calendar view here */}
        <div className="calendar-placeholder">
          Calendar Component (Would integrate with a calendar library)
        </div>
      </div>

      <div className="time-slots">
        <h3>Operating Hours</h3>
        <div className="hours-grid">
          {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
            <div key={day} className="day-row">
              <span className="day-name">{day}</span>
              <div className="hours-input">
                <input type="time" defaultValue="06:00" />
                <span>to</span>
                <input type="time" defaultValue="22:00" />
              </div>
              <label className="closed-toggle">
                <input type="checkbox" />
                <span>Closed</span>
              </label>
            </div>
          ))}
        </div>

        <div className="maintenance-blocks">
          <h3>Maintenance Blocks</h3>
          <button className="add-btn">
            Add Maintenance Block
          </button>
          
          <div className="blocks-list">
            {mockAnalytics.maintenanceSchedule.map(schedule => (
              <div key={schedule.id} className="block-item">
                <div className="block-info">
                  <h4>{schedule.court}</h4>
                  <p>{schedule.type}</p>
                  <p>{schedule.date} • {schedule.time}</p>
                </div>
                <div className="block-actions">
                  <button className="edit-btn">Edit</button>
                  <button className="delete-btn">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`facility-management ${isDark ? 'dark' : 'light'}`}>
      <div className="management-header">
        <h1>Facility Management</h1>
        <div className="tab-navigation">
          <button 
            className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
            onClick={() => setActiveTab('details')}
          >
            Facility Details
          </button>
          <button 
            className={`tab-btn ${activeTab === 'courts' ? 'active' : ''}`}
            onClick={() => setActiveTab('courts')}
          >
            Court Management
          </button>
          <button 
            className={`tab-btn ${activeTab === 'availability' ? 'active' : ''}`}
            onClick={() => setActiveTab('availability')}
          >
            Availability
          </button>
        </div>
      </div>

      <div className="management-content">
        {activeTab === 'details' && renderDetailsTab()}
        {activeTab === 'courts' && renderCourtsTab()}
        {activeTab === 'availability' && renderAvailabilityTab()}
      </div>
    </div>
  );
};

export default FacilityManagement;
