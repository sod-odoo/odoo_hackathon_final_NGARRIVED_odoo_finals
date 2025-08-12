import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import './OwnerProfile.css';

const OwnerProfile = () => {
  const { isDark } = useTheme();
  const [showEditModal, setShowEditModal] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Sophia Carter',
    email: 'sophia.carter@email.com',
    phone: '(555) 123-4567',
    address: 'San Francisco, CA',
    picture: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1eD3eD46ui3rILX37CuwpJGAi1A3ggp0PlTB8yf5gbY0zbdDRgPSR2MLgAYFgaHJ6xyVkEbmYD_wY0JoL3xoZgOYNUT5I7nQldDvu4C9yXv1EP2mrldK5M9KuOT0jmOejfu0A4RCO17pDt786-NuNjlj-TYruFnmPeSmK53moCKq8s4AYHYcVs5xhgKdddrx0C4yXnMCmOsV-QU-kYnGlZS_72A6U7room4NJnyZUuZBF448OgW6Xh__xGFlRsq-OIhhzgq6EkP4',
    role: 'Owner',
    joinedYear: '2021',
    about: 'Sophia Carter is the owner of QuickCourt, a platform for booking sports facilities. She is passionate about sports and making it easier for people to find and book courts.'
  });

  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    picture: ''
  });

  const handleEditProfile = () => {
    setEditForm({
      name: profileData.name,
      email: profileData.email,
      phone: profileData.phone,
      address: profileData.address,
      picture: profileData.picture
    });
    setShowEditModal(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfileData(prev => ({
      ...prev,
      ...editForm
    }));
    setShowEditModal(false);
  };

  const handleInputChange = (field, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const settingsItems = [
    {
      id: 'password',
      title: 'Change Password',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
          <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
        </svg>
      )
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
          <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
        </svg>
      )
    },
    {
      id: 'payment',
      title: 'Payment Methods',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
          <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
        </svg>
      )
    },
    {
      id: 'logout',
      title: 'Logout',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
          <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
        </svg>
      )
    }
  ];

  const handleSettingClick = (settingId) => {
    switch (settingId) {
      case 'notifications':
        alert('Notification settings will be displayed here');
        break;
      case 'privacy':
        alert('Privacy settings will be displayed here');
        break;
      case 'security':
        alert('Security settings will be displayed here');
        break;
      case 'billing':
        alert('Billing information will be displayed here');
        break;
      default:
        alert('Setting functionality will be implemented here');
    }
  };

  return (
    <div className={`owner-profile ${isDark ? 'dark' : 'light'}`}>
      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="edit-modal">
          <div className="modal-overlay" onClick={() => setShowEditModal(false)}></div>
          <div className="modal-content">
            <h2>Edit Profile</h2>
            <form onSubmit={handleSaveProfile} className="edit-form">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Name"
                  value={editForm.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  placeholder="Email"
                  value={editForm.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Phone"
                  value={editForm.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Address"
                  value={editForm.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="url"
                  placeholder="Profile Picture URL"
                  value={editForm.picture}
                  onChange={(e) => handleInputChange('picture', e.target.value)}
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="save-btn">Save</button>
                <button type="button" className="cancel-btn" onClick={() => setShowEditModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="profile-container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-content">
            <div className="profile-avatar">
              <img src={profileData.picture} alt="Profile" className="avatar-image" />
            </div>
            <div className="profile-info">
              <h1 className="profile-name">{profileData.name}</h1>
              <p className="profile-role">{profileData.role}</p>
              <p className="profile-joined">Joined in {profileData.joinedYear}</p>
            </div>
          </div>
          <button className="edit-profile-btn" onClick={handleEditProfile}>
            Edit Profile
          </button>
        </div>

        {/* About Section */}
        <div className="profile-section">
          <h2 className="section-title">About</h2>
          <p className="about-text">{profileData.about}</p>
        </div>

        {/* Contact Information */}
        <div className="profile-section">
          <h2 className="section-title">Contact Information</h2>
          <div className="contact-grid">
            <div className="contact-item">
              <span className="contact-label">Email</span>
              <span className="contact-value">{profileData.email}</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Phone</span>
              <span className="contact-value">{profileData.phone}</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Location</span>
              <span className="contact-value">{profileData.address}</span>
            </div>
          </div>
        </div>

        {/* Account Settings */}
        <div className="profile-section">
          <h2 className="section-title">Account Settings</h2>
          <div className="settings-list">
            {settingsItems.map(item => (
              <div 
                key={item.id}
                className="setting-item"
                onClick={() => handleSettingClick(item.id)}
              >
                <span className="setting-title">{item.title}</span>
                <div className="setting-icon">
                  {item.icon}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerProfile;
