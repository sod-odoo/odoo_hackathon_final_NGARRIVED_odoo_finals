import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const TimeSlotPicker = ({ 
  timeSlots = [], 
  selectedSlot, 
  onSlotSelect, 
  unavailableSlots = [],
  bookedSlots = [],
  duration = 1,
  className = "",
  title = "Available Time Slots"
}) => {
  const { isDark } = useTheme();

  // Generate default time slots if none provided
  const defaultTimeSlots = () => {
    const slots = [];
    for (let hour = 6; hour <= 23; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
      if (hour < 23) {
        slots.push(`${hour.toString().padStart(2, '0')}:30`);
      }
    }
    return slots;
  };

  const slots = timeSlots.length > 0 ? timeSlots : defaultTimeSlots();

  const getSlotStatus = (slot) => {
    if (unavailableSlots.includes(slot)) return 'unavailable';
    if (bookedSlots.includes(slot)) return 'booked';
    if (selectedSlot === slot) return 'selected';
    return 'available';
  };

  const getSlotClassName = (status) => {
    const baseClasses = 'p-3 rounded-lg text-sm font-medium transition-all border';
    
    switch (status) {
      case 'selected':
        return `${baseClasses} bg-primary text-white border-primary`;
      case 'unavailable':
        return `${baseClasses} bg-gray-300 text-gray-500 cursor-not-allowed border-gray-300`;
      case 'booked':
        return `${baseClasses} bg-red-100 text-red-600 cursor-not-allowed border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800`;
      case 'available':
      default:
        return `${baseClasses} ${
          isDark
            ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border-gray-700'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-200'
        }`;
    }
  };

  const handleSlotClick = (slot) => {
    const status = getSlotStatus(slot);
    if (status === 'available' && onSlotSelect) {
      onSlotSelect(slot);
    }
  };

  const formatTime = (slot) => {
    // Convert 24-hour format to 12-hour format
    const [hours, minutes] = slot.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getSlotIcon = (status) => {
    switch (status) {
      case 'selected':
        return (
          <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        );
      case 'booked':
        return (
          <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        );
      case 'unavailable':
        return (
          <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`time-slot-picker ${className}`}>
      <div className="mb-4">
        <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {title}
        </h3>
        {duration > 1 && (
          <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Duration: {duration} hour{duration > 1 ? 's' : ''}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
        {slots.map((slot) => {
          const status = getSlotStatus(slot);
          const isClickable = status === 'available';
          
          return (
            <button
              key={slot}
              onClick={() => handleSlotClick(slot)}
              disabled={!isClickable}
              className={getSlotClassName(status)}
              title={
                status === 'booked' 
                  ? 'This slot is already booked'
                  : status === 'unavailable'
                    ? 'This slot is not available'
                    : ''
              }
            >
              <div className="flex items-center justify-center">
                <span>{formatTime(slot)}</span>
                {getSlotIcon(status)}
              </div>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded"></div>
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Selected</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded ${
              isDark ? 'bg-gray-800' : 'bg-gray-100'
            }`}></div>
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Available</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-100 dark:bg-red-900/20 rounded"></div>
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Booked</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-300 rounded"></div>
            <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Unavailable</span>
          </div>
        </div>
      </div>

      {/* Selected Slot Summary */}
      {selectedSlot && (
        <div className={`mt-4 p-4 rounded-lg border ${
          isDark ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Selected Time
              </h4>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {formatTime(selectedSlot)}
                {duration > 1 && ` - ${formatTime(
                  `${(parseInt(selectedSlot.split(':')[0]) + duration).toString().padStart(2, '0')}:${selectedSlot.split(':')[1]}`
                )}`}
              </p>
            </div>
            <div className="flex items-center text-primary">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimeSlotPicker;
