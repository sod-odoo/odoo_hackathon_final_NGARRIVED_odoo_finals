import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Calendar = ({ 
  selectedDate, 
  onDateSelect, 
  minDate = new Date().toISOString().split('T')[0],
  maxDate = null,
  disabledDates = [],
  className = "" 
}) => {
  const { isDark } = useTheme();
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const generateCalendarDays = () => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const minDateObj = minDate ? new Date(minDate) : null;
    const maxDateObj = maxDate ? new Date(maxDate) : null;

    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      const isCurrentMonth = date.getMonth() === currentMonth;
      const isPast = minDateObj && date < minDateObj;
      const isFuture = maxDateObj && date > maxDateObj;
      const isToday = date.toDateString() === today.toDateString();
      const isSelected = selectedDate && date.toISOString().split('T')[0] === selectedDate;
      const isDisabled = disabledDates.includes(date.toISOString().split('T')[0]);

      days.push({
        date: date,
        day: date.getDate(),
        isCurrentMonth,
        isPast,
        isFuture,
        isToday,
        isSelected,
        isDisabled,
        dateString: date.toISOString().split('T')[0]
      });
    }

    return days;
  };

  const calendarDays = generateCalendarDays();

  const navigateMonth = (direction) => {
    if (direction === 'prev') {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    } else {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    }
  };

  const handleDateClick = (day) => {
    if (!day.isPast && !day.isFuture && !day.isDisabled && day.isCurrentMonth && onDateSelect) {
      onDateSelect(day.dateString);
    }
  };

  return (
    <div className={`calendar-component ${className}`}>
      <div className={`p-6 rounded-xl border ${
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {monthNames[currentMonth]} {currentYear}
          </h3>
          <div className="flex space-x-2">
            <button
              onClick={() => navigateMonth('prev')}
              className={`p-2 rounded-lg transition-colors ${
                isDark 
                  ? 'hover:bg-gray-700 text-gray-400 hover:text-white' 
                  : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
              }`}
              aria-label="Previous month"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            <button
              onClick={() => navigateMonth('next')}
              className={`p-2 rounded-lg transition-colors ${
                isDark 
                  ? 'hover:bg-gray-700 text-gray-400 hover:text-white' 
                  : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
              }`}
              aria-label="Next month"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div
              key={day}
              className={`p-2 text-center text-sm font-medium ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, index) => {
            const isClickable = day.isCurrentMonth && !day.isPast && !day.isFuture && !day.isDisabled;
            
            return (
              <button
                key={index}
                onClick={() => handleDateClick(day)}
                disabled={!isClickable}
                className={`
                  p-2 text-center text-sm rounded-lg transition-all relative
                  ${day.isCurrentMonth
                    ? isClickable
                      ? day.isSelected
                        ? 'bg-primary text-white font-semibold'
                        : day.isToday
                          ? 'bg-primary/20 text-primary font-medium'
                          : isDark
                            ? 'text-gray-300 hover:bg-gray-700'
                            : 'text-gray-700 hover:bg-gray-100'
                      : 'text-gray-400 cursor-not-allowed opacity-50'
                    : 'text-gray-400 cursor-default'
                  }
                `}
                title={day.isDisabled ? 'This date is not available' : ''}
              >
                {day.day}
                {day.isToday && !day.isSelected && (
                  <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>
                )}
              </button>
            );
          })}
        </div>

        {/* Calendar Legend */}
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap gap-4 text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-primary rounded"></div>
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Selected</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-primary/20 rounded"></div>
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Today</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-gray-300 rounded"></div>
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Unavailable</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
