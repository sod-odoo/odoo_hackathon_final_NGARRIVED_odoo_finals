import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import FacilityLayout from '../components/facility/FacilityLayout';
import './AddCourt.css';

const AddCourt = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  
  const [formData, setFormData] = useState({
    courtName: '',
    sportType: '',
    pricePerHour: '',
    operatingHours: {
      openTime: '06:00',
      closeTime: '22:00'
    },
    description: '',
    amenities: [],
    courtSize: '',
    surfaceType: '',
    lighting: false,
    airConditioning: false,
    parking: false,
    changingRooms: false,
    equipmentRental: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const sportTypes = [
    'Badminton',
    'Tennis',
    'Basketball',
    'Volleyball',
    'Squash',
    'Table Tennis',
    'Football',
    'Cricket',
    'Other'
  ];

  const surfaceTypes = [
    'Hard Court',
    'Clay Court',
    'Grass Court',
    'Synthetic',
    'Wooden',
    'Concrete',
    'Other'
  ];

  const courtSizes = [
    'Standard',
    'Professional',
    'Training',
    'Mini',
    'Custom'
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleAmenityChange = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.courtName.trim()) {
      newErrors.courtName = 'Court name is required';
    } else if (formData.courtName.trim().length < 2) {
      newErrors.courtName = 'Court name must be at least 2 characters long';
    }

    if (!formData.sportType) {
      newErrors.sportType = 'Sport type is required';
    }

    if (!formData.pricePerHour || formData.pricePerHour <= 0) {
      newErrors.pricePerHour = 'Valid price per hour is required';
    } else if (formData.pricePerHour > 10000) {
      newErrors.pricePerHour = 'Price per hour cannot exceed ₹10,000';
    }

    if (!formData.courtSize) {
      newErrors.courtSize = 'Court size is required';
    }

    if (!formData.surfaceType) {
      newErrors.surfaceType = 'Surface type is required';
    }

    // Validate operating hours
    if (formData.operatingHours.openTime >= formData.operatingHours.closeTime) {
      newErrors.operatingHours = 'Closing time must be after opening time';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: Replace with actual API call
      // const response = await fetch('/api/facility/courts', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${localStorage.getItem('userToken')}`
      //   },
      //   body: JSON.stringify(formData)
      // });

      // if (response.ok) {
      //   navigate('/facility/management');
      // } else {
      //   throw new Error('Failed to add court');
      // }

      // Simulate API call for now
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show success message
      setIsSuccess(true);
      
      // Wait a moment then redirect
      setTimeout(() => {
        navigate('/facility/management');
      }, 1500);
    } catch (error) {
      console.error('Error adding court:', error);
      setErrors({ submit: 'Failed to add court. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/facility/management');
  };

  return (
    <FacilityLayout>
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <div className="flex min-w-72 flex-col gap-3">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center space-x-2 text-sm mb-2">
              <button
                onClick={() => navigate('/facility/dashboard')}
                className={`hover:underline ${isDark ? 'text-gray-400 hover:text-white' : 'text-[#5c8a83] hover:text-[#101817]'}`}
              >
                Dashboard
              </button>
              <span className={isDark ? 'text-gray-600' : 'text-[#9dbeb9]'}>/</span>
              <button
                onClick={() => navigate('/facility/management')}
                className={`hover:underline ${isDark ? 'text-gray-400 hover:text-white' : 'text-[#5c8a83] hover:text-[#101817]'}`}
              >
                Facility Management
              </button>
              <span className={isDark ? 'text-gray-600' : 'text-[#9dbeb9]'}>/</span>
              <span className={isDark ? 'text-white' : 'text-[#101817]'}>Add Court</span>
            </nav>
            
            <h1 className={`text-[32px] font-bold leading-tight ${isDark ? 'text-white' : 'text-[#101817]'}`}>
              Add New Court
            </h1>
            <p className={isDark ? 'text-gray-400' : 'text-[#5c8a83]'}>
              Add a new court to your facility
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-4 py-3 space-y-6">
          {/* Basic Information */}
          <div className={`rounded-lg border p-6 ${isDark ? 'border-[#3d5c57] bg-[#1f2e2c]' : 'border-[#d4e2e0] bg-[#f9fbfb]'}`}>
            <h2 className={`text-xl font-semibold mb-4 ${isDark ? 'text-white' : 'text-[#101817]'}`}>
              Basic Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>
                  Court Name *
                </label>
                <input
                  type="text"
                  name="courtName"
                  value={formData.courtName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    isDark 
                      ? 'bg-[#2b403d] border-[#3d5c57] text-white' 
                      : 'bg-white border-[#d4e2e0] text-[#101817]'
                  } focus:ring-2 focus:ring-[#67ccbd] focus:border-transparent`}
                  placeholder="e.g., Court A, Tennis Court 1"
                />
                {errors.courtName && (
                  <p className="text-red-500 text-sm mt-1">{errors.courtName}</p>
                )}
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>
                  Sport Type *
                </label>
                <select
                  name="sportType"
                  value={formData.sportType}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    isDark 
                      ? 'bg-[#2b403d] border-[#3d5c57] text-white' 
                      : 'bg-white border-[#d4e2e0] text-[#101817]'
                  } focus:ring-2 focus:ring-[#67ccbd] focus:border-transparent`}
                >
                  <option value="">Select Sport Type</option>
                  {sportTypes.map(sport => (
                    <option key={sport} value={sport}>{sport}</option>
                  ))}
                </select>
                {errors.sportType && (
                  <p className="text-red-500 text-sm mt-1">{errors.sportType}</p>
                )}
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>
                  Price per Hour (₹) *
                </label>
                <input
                  type="number"
                  name="pricePerHour"
                  value={formData.pricePerHour}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className={`w-full px-4 py-3 rounded-lg border ${
                    isDark 
                      ? 'bg-[#2b403d] border-[#3d5c57] text-white' 
                      : 'bg-white border-[#d4e2e0] text-[#101817]'
                  } focus:ring-2 focus:ring-[#67ccbd] focus:border-transparent`}
                  placeholder="0.00"
                />
                {errors.pricePerHour && (
                  <p className="text-red-500 text-sm mt-1">{errors.pricePerHour}</p>
                )}
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>
                  Court Size *
                </label>
                <select
                  name="courtSize"
                  value={formData.courtSize}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    isDark 
                      ? 'bg-[#2b403d] border-[#3d5c57] text-white' 
                      : 'bg-white border-[#d4e2e0] text-[#101817]'
                  } focus:ring-2 focus:ring-[#67ccbd] focus:border-transparent`}
                >
                  <option value="">Select Court Size</option>
                  {courtSizes.map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
                {errors.courtSize && (
                  <p className="text-red-500 text-sm mt-1">{errors.courtSize}</p>
                )}
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>
                  Surface Type *
                </label>
                <select
                  name="surfaceType"
                  value={formData.surfaceType}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    isDark 
                      ? 'bg-[#2b403d] border-[#3d5c57] text-white' 
                      : 'bg-white border-[#d4e2e0] text-[#101817]'
                  } focus:ring-2 focus:ring-[#67ccbd] focus:border-transparent`}
                >
                  <option value="">Select Surface Type</option>
                  {surfaceTypes.map(surface => (
                    <option key={surface} value={surface}>{surface}</option>
                  ))}
                </select>
                {errors.surfaceType && (
                  <p className="text-red-500 text-sm mt-1">{errors.surfaceType}</p>
                )}
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  className={`w-full px-4 py-3 rounded-lg border ${
                    isDark 
                      ? 'bg-[#2b403d] border-[#3d5c57] text-white' 
                      : 'bg-white border-[#d4e2e0] text-[#101817]'
                  } focus:ring-2 focus:ring-[#67ccbd] focus:border-transparent`}
                  placeholder="Describe the court, its features, and any special characteristics..."
                />
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div className={`rounded-lg border p-6 ${isDark ? 'border-[#3d5c57] bg-[#1f2e2c]' : 'border-[#d4e2e0] bg-[#f9fbfb]'}`}>
            <h2 className={`text-xl font-semibold mb-4 ${isDark ? 'text-white' : 'text-[#101817]'}`}>
              Operating Hours
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>
                  Opening Time
                </label>
                <input
                  type="time"
                  name="operatingHours.openTime"
                  value={formData.operatingHours.openTime}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    isDark 
                      ? 'bg-[#2b403d] border-[#3d5c57] text-white' 
                      : 'bg-white border-[#d4e2e0] text-[#101817]'
                  } focus:ring-2 focus:ring-[#67ccbd] focus:border-transparent`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>
                  Closing Time
                </label>
                <input
                  type="time"
                  name="operatingHours.closeTime"
                  value={formData.operatingHours.closeTime}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    isDark 
                      ? 'bg-[#2b403d] border-[#3d5c57] text-white' 
                      : 'bg-white border-[#d4e2e0] text-[#101817]'
                  } focus:ring-2 focus:ring-[#67ccbd] focus:border-transparent`}
                />
              </div>
            </div>
            
            {/* Operating Hours Error */}
            {errors.operatingHours && (
              <p className="text-red-500 text-sm mt-2">{errors.operatingHours}</p>
            )}
          </div>

          {/* Amenities */}
          <div className={`rounded-lg border p-6 ${isDark ? 'border-[#3d5c57] bg-[#1f2e2c]' : 'border-[#d4e2e0] bg-[#f9fbfb]'}`}>
            <h2 className={`text-xl font-semibold mb-4 ${isDark ? 'text-white' : 'text-[#101817]'}`}>
              Amenities & Features
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="lighting"
                  checked={formData.lighting}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-[#67ccbd] bg-gray-100 border-gray-300 rounded focus:ring-[#67ccbd] focus:ring-2"
                />
                <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>Lighting</span>
              </label>

              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="airConditioning"
                  checked={formData.airConditioning}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-[#67ccbd] bg-gray-100 border-gray-300 rounded focus:ring-[#67ccbd] focus:ring-2"
                />
                <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>Air Conditioning</span>
              </label>

              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="parking"
                  checked={formData.parking}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-[#67ccbd] bg-gray-100 border-gray-300 rounded focus:ring-[#67ccbd] focus:ring-2"
                />
                <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>Parking</span>
              </label>

              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="changingRooms"
                  checked={formData.changingRooms}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-[#67ccbd] bg-gray-100 border-gray-300 rounded focus:ring-[#67ccbd] focus:ring-2"
                />
                <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>Changing Rooms</span>
              </label>

              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="equipmentRental"
                  checked={formData.equipmentRental}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-[#67ccbd] bg-gray-100 border-gray-300 rounded focus:ring-[#67ccbd] focus:ring-2"
                />
                <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-[#101817]'}`}>Equipment Rental</span>
              </label>
            </div>
          </div>

          {/* Success Message */}
          {isSuccess && (
            <div className={`rounded-lg border p-4 ${isDark ? 'border-green-500 bg-green-900/20' : 'border-green-300 bg-green-50'}`}>
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <p className="text-green-600 text-sm font-medium">Court added successfully! Redirecting to Facility Management...</p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {errors.submit && (
            <div className={`rounded-lg border p-4 ${isDark ? 'border-red-500 bg-red-900/20' : 'border-red-300 bg-red-50'}`}>
              <p className="text-red-600 text-sm">{errors.submit}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-6">
            <button
              type="button"
              onClick={handleCancel}
              className={`px-6 py-3 rounded-lg border font-medium transition-colors ${
                isDark 
                  ? 'border-[#3d5c57] text-[#9dbeb9] hover:bg-[#2b403d]' 
                  : 'border-[#d4e2e0] text-[#5c8a83] hover:bg-[#eaf1f0]'
              }`}
            >
              Cancel
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                isSubmitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]'
              }`}
            >
              {isSubmitting ? 'Adding Court...' : 'Add Court'}
            </button>
          </div>
        </form>
      </div>
    </FacilityLayout>
  );
};

export default AddCourt;
