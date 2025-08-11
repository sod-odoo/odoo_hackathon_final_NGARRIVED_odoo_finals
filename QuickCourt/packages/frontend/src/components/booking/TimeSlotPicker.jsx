import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import PropTypes from 'prop-types';

const TimeSlotPicker = ({
  availableSlots,
  selectedStartTime,
  selectedDuration,
  onStartTimeSelect,
  onDurationSelect,
  minDuration,
  maxDuration,
  stepDuration = 30 // in minutes
}) => {
  const { isDark } = useTheme();

  // Generate time slots from 6 AM to 10 PM
  const generateTimeSlots = () => {
    const slots = [];
    const start = 6; // 6 AM
    const end = 22; // 10 PM

    for (let hour = start; hour < end; hour++) {
      for (let minute = 0; minute < 60; minute += stepDuration) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const isAvailable = !availableSlots || availableSlots.includes(time);
        slots.push({ time, isAvailable });
      }
    }

    return slots;
  };

  // Generate duration options (in minutes)
  const generateDurationOptions = () => {
    const options = [];
    const minDur = minDuration || 30;
    const maxDur = maxDuration || 180;
    
    for (let duration = minDur; duration <= maxDur; duration += stepDuration) {
      const hours = Math.floor(duration / 60);
      const minutes = duration % 60;
      const label = hours > 0 
        ? minutes > 0 
          ? `${hours}h ${minutes}m`
          : `${hours}h`
        : `${minutes}m`;
      
      options.push({ value: duration, label });
    }

    return options;
  };

  const selectClasses = `
    form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg
    focus:outline-0 focus:ring-0 h-14 p-[15px] text-base font-normal leading-normal
    ${isDark 
      ? 'text-white border-[#3d5c57] bg-[#1f2e2c] focus:border-[#3d5c57] placeholder-[#9dbeb9]'
      : 'text-[#101817] border-[#d4e2e0] bg-white focus:border-[#67ccbd] placeholder-[#5c8a83]'
    }
  `;

  return (
    <div className="flex flex-col gap-4">
      {/* Start Time Selection */}
      <div className="flex flex-col gap-2">
        <label className="flex flex-col min-w-40 flex-1">
          <span className={`text-sm font-medium mb-1 ${
            isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
          }`}>
            Start Time
          </span>
          <select
            value={selectedStartTime || ''}
            onChange={(e) => onStartTimeSelect(e.target.value)}
            className={selectClasses}
          >
            <option value="">Select Start Time</option>
            {generateTimeSlots().map(({ time, isAvailable }) => (
              <option key={time} value={time} disabled={!isAvailable}>
                {time}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Duration Selection */}
      <div className="flex flex-col gap-2">
        <label className="flex flex-col min-w-40 flex-1">
          <span className={`text-sm font-medium mb-1 ${
            isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
          }`}>
            Duration
          </span>
          <select
            value={selectedDuration || ''}
            onChange={(e) => onDurationSelect(Number(e.target.value))}
            className={selectClasses}
          >
            <option value="">Select Duration</option>
            {generateDurationOptions().map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
};

TimeSlotPicker.propTypes = {
  availableSlots: PropTypes.arrayOf(PropTypes.string),
  selectedStartTime: PropTypes.string,
  selectedDuration: PropTypes.number,
  onStartTimeSelect: PropTypes.func.isRequired,
  onDurationSelect: PropTypes.func.isRequired,
  minDuration: PropTypes.number,
  maxDuration: PropTypes.number,
  stepDuration: PropTypes.number
};

export default TimeSlotPicker;
