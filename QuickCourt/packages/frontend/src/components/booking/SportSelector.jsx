import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import PropTypes from 'prop-types';

const SportSelector = ({ 
  selectedSport,
  onSportSelect,
  availableSports,
  disabled = false
}) => {
  const { isDark } = useTheme();

  // Default sports if none provided
  const defaultSports = [
    { id: 'tennis', name: 'Tennis', icon: '🎾' },
    { id: 'basketball', name: 'Basketball', icon: '🏀' },
    { id: 'badminton', name: 'Badminton', icon: '🏸' },
    { id: 'volleyball', name: 'Volleyball', icon: '🏐' },
    { id: 'soccer', name: 'Soccer', icon: '⚽' },
    { id: 'swimming', name: 'Swimming', icon: '🏊‍♂️' },
    { id: 'table-tennis', name: 'Table Tennis', icon: '🏓' },
    { id: 'fitness', name: 'Fitness', icon: '💪' }
  ];

  const sports = availableSports || defaultSports;

  const selectClasses = `
    form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg
    focus:outline-0 focus:ring-0 h-14 p-[15px] text-base font-normal leading-normal
    ${isDark 
      ? 'text-white border-[#3d5c57] bg-[#1f2e2c] focus:border-[#3d5c57] placeholder-[#9dbeb9]'
      : 'text-[#101817] border-[#d4e2e0] bg-white focus:border-[#67ccbd] placeholder-[#5c8a83]'
    }
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
  `;

  return (
    <div className="flex flex-col gap-2">
      <label className="flex flex-col min-w-40 flex-1">
        <span className={`text-sm font-medium mb-1 ${
          isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
        }`}>
          Sport
        </span>
        <select
          value={selectedSport || ''}
          onChange={(e) => onSportSelect(e.target.value)}
          className={selectClasses}
          disabled={disabled}
        >
          <option value="">Select Sport</option>
          {sports.map((sport) => (
            <option key={sport.id} value={sport.id}>
              {sport.icon} {sport.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
};

SportSelector.propTypes = {
  selectedSport: PropTypes.string,
  onSportSelect: PropTypes.func.isRequired,
  availableSports: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      icon: PropTypes.string
    })
  ),
  disabled: PropTypes.bool
};

export default SportSelector;
