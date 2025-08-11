import React, { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import PropTypes from 'prop-types';

const Calendar = ({ selectedDate, onDateSelect, minDate, maxDate, disabledDates }) => {
  const { isDark } = useTheme();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  const handlePrevMonth = () => {
    if (minDate && new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1) < minDate) {
      return;
    }
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1));
  };

  const handleNextMonth = () => {
    if (maxDate && new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1) > maxDate) {
      return;
    }
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1));
  };

  const isDateDisabled = (date) => {
    if (!date) return true;
    
    const currentDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), date);
    
    if (minDate && currentDate < minDate) return true;
    if (maxDate && currentDate > maxDate) return true;
    if (disabledDates?.some(disabledDate => 
      disabledDate.getFullYear() === currentDate.getFullYear() &&
      disabledDate.getMonth() === currentDate.getMonth() &&
      disabledDate.getDate() === currentDate.getDate()
    )) return true;

    return false;
  };

  const isDateSelected = (date) => {
    if (!selectedDate || !date) return false;
    
    return (
      selectedDate.getFullYear() === currentMonth.getFullYear() &&
      selectedDate.getMonth() === currentMonth.getMonth() &&
      selectedDate.getDate() === date
    );
  };

  const handleDateClick = (date) => {
    if (isDateDisabled(date)) return;
    onDateSelect(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), date));
  };

  return (
    <div className="flex min-w-72 max-w-[336px] flex-1 flex-col gap-0.5">
      {/* Month Navigation */}
      <div className="flex items-center p-1 justify-between">
        <button
          onClick={handlePrevMonth}
          className={isDark ? 'text-white' : 'text-[#101817]'}
          disabled={minDate && new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1) < minDate}
        >
          <div className="flex size-10 items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
              <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
            </svg>
          </div>
        </button>
        <p className={`${isDark ? 'text-white' : 'text-[#101817]'} text-base font-bold leading-tight flex-1 text-center`}>
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </p>
        <button
          onClick={handleNextMonth}
          className={isDark ? 'text-white' : 'text-[#101817]'}
          disabled={maxDate && new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1) > maxDate}
        >
          <div className="flex size-10 items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
              <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
            </svg>
          </div>
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7">
        {/* Weekday Headers */}
        {weekDays.map((day, index) => (
          <p
            key={index}
            className={`${
              isDark ? 'text-white' : 'text-[#101817]'
            } text-[13px] font-bold leading-normal tracking-[0.015em] flex h-12 w-full items-center justify-center pb-0.5`}
          >
            {day}
          </p>
        ))}

        {/* Empty cells for days before the first day of the month */}
        {Array.from({ length: firstDayOfMonth }).map((_, index) => (
          <div key={`empty-start-${index}`} className="h-12 w-full" />
        ))}

        {/* Calendar Days */}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const date = index + 1;
          const isDisabled = isDateDisabled(date);
          const isSelected = isDateSelected(date);

          return (
            <button
              key={date}
              onClick={() => handleDateClick(date)}
              disabled={isDisabled}
              className={`h-12 w-full ${
                isDark ? 'text-white' : 'text-[#101817]'
              } text-sm font-medium leading-normal`}
            >
              <div
                className={`flex size-full items-center justify-center rounded-full ${
                  isSelected
                    ? isDark
                      ? 'bg-blue-600 text-white'
                      : 'bg-[#67ccbd] text-[#141f1d]'
                    : isDisabled
                    ? isDark
                      ? 'text-gray-600'
                      : 'text-[#5c8a83]'
                    : ''
                }`}
              >
                {date}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

Calendar.propTypes = {
  selectedDate: PropTypes.instanceOf(Date),
  onDateSelect: PropTypes.func.isRequired,
  minDate: PropTypes.instanceOf(Date),
  maxDate: PropTypes.instanceOf(Date),
  disabledDates: PropTypes.arrayOf(PropTypes.instanceOf(Date))
};

export default Calendar;
