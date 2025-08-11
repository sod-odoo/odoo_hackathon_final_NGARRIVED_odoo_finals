import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import './FacilityBookings.css';

const FacilityBookings = () => {
  const { isDark } = useTheme();
  const [selectedMonth, setSelectedMonth] = useState('July 2024');
  const [activeFilters, setActiveFilters] = useState(['Booked']);

  // Sample booking data
  const upcomingBookings = [
    {
      id: 1,
      user: 'Sophia Carter',
      court: 'Central Park Tennis Court 3',
      time: 'July 20, 2024, 10:00 AM - 11:00 AM',
      status: 'Booked'
    },
    {
      id: 2,
      user: 'Ethan Clark',
      court: 'Riverside Basketball Court 1',
      time: 'July 22, 2024, 6:00 PM - 7:00 PM',
      status: 'Booked'
    },
    {
      id: 3,
      user: 'Olivia Davis',
      court: 'Lakeside Volleyball Court 2',
      time: 'July 25, 2024, 4:00 PM - 5:00 PM',
      status: 'Booked'
    }
  ];

  const pastBookings = [
    {
      id: 4,
      user: 'Liam Wilson',
      court: 'Central Park Tennis Court 1',
      time: 'July 10, 2024, 9:00 AM - 10:00 AM',
      status: 'Completed'
    },
    {
      id: 5,
      user: 'Ava Martinez',
      court: 'Riverside Basketball Court 2',
      time: 'July 15, 2024, 7:00 PM - 8:00 PM',
      status: 'Cancelled'
    }
  ];

  // Generate calendar days for July 2024
  const generateCalendarDays = () => {
    const days = [];
    const startDate = new Date(2024, 6, 1); // July 1, 2024
    const endDate = new Date(2024, 6, 31); // July 31, 2024
    const startDay = startDate.getDay(); // Day of week for July 1st

    // Add empty cells for days before the 1st
    for (let i = 0; i < startDay; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let day = 1; day <= 31; day++) {
      days.push(day);
    }

    return days;
  };

  const calendarDays = generateCalendarDays();
  const selectedDate = 5; // Highlight July 5th as example

  const handleFilterToggle = (filter) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleBookingAction = (bookingId, action) => {
    // Implement booking actions (approve, cancel, etc.)
    switch (action) {
      case 'approve':
        alert(`Booking ${bookingId} has been approved`);
        break;
      case 'cancel':
        if (window.confirm('Are you sure you want to cancel this booking?')) {
          alert(`Booking ${bookingId} has been cancelled`);
        }
        break;
      case 'complete':
        alert(`Booking ${bookingId} has been marked as completed`);
        break;
      default:
        alert(`Action ${action} performed on booking ${bookingId}`);
    }
  };

  return (
    <div className={`facility-bookings ${isDark ? 'dark' : 'light'}`}>
      {/* Header */}
      <div className="bookings-header">
        <h1>My Bookings</h1>
      </div>

      {/* Upcoming Bookings Section */}
      <div className="bookings-section">
        <h3>Upcoming Bookings</h3>
        
        {/* Filter Buttons */}
        <div className="filter-buttons">
          {['Booked', 'Cancelled', 'Completed'].map(filter => (
            <button 
              key={filter}
              className={`filter-btn ${activeFilters.includes(filter) ? 'active' : ''}`}
              onClick={() => handleFilterToggle(filter)}
            >
              {filter}
              <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" fill="currentColor" viewBox="0 0 256 256">
                <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
              </svg>
            </button>
          ))}
        </div>

        {/* Calendar View */}
        <div className="calendar-section">
          <div className="calendar-container">
            {/* July Calendar */}
            <div className="calendar">
              <div className="calendar-header">
                <button className="nav-btn" onClick={handlePrevMonth}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18px" height="18px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
                  </svg>
                </button>
                <h4>July 2024</h4>
                <div style={{width: '40px'}}></div> {/* Spacer */}
              </div>
              
              <div className="calendar-grid">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                  <div key={day} className="calendar-day-header">{day}</div>
                ))}
                {calendarDays.map((day, index) => (
                  <button 
                    key={index} 
                    className={`calendar-day ${!day ? 'empty' : ''} ${day === selectedDate ? 'selected' : ''} ${day >= 5 && day <= 30 ? 'range' : ''}`}
                    disabled={!day}
                  >
                    {day && (
                      <div className={`day-content ${day === selectedDate ? 'highlighted' : ''}`}>
                        {day}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* August Calendar */}
            <div className="calendar">
              <div className="calendar-header">
                <div style={{width: '40px'}}></div> {/* Spacer */}
                <h4>August 2024</h4>
                <button className="nav-btn" onClick={handleNextMonth}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18px" height="18px" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
                  </svg>
                </button>
              </div>
              
              <div className="calendar-grid">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                  <div key={day} className="calendar-day-header">{day}</div>
                ))}
                {/* August calendar days - simplified for demo */}
                {Array.from({length: 35}, (_, i) => {
                  const day = i >= 3 && i <= 33 ? i - 2 : null;
                  const isSelected = day === 7;
                  return (
                    <button 
                      key={i} 
                      className={`calendar-day ${!day ? 'empty' : ''} ${isSelected ? 'selected' : ''} ${day >= 1 && day <= 7 ? 'range' : ''}`}
                      disabled={!day}
                    >
                      {day && (
                        <div className={`day-content ${isSelected ? 'highlighted' : ''}`}>
                          {day}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Bookings Table */}
        <div className="bookings-table-container">
          <div className="bookings-table">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Court</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {upcomingBookings.map(booking => (
                  <tr key={booking.id}>
                    <td className="user-name">{booking.user}</td>
                    <td className="court-name">{booking.court}</td>
                    <td className="booking-time">{booking.time}</td>
                    <td className="booking-status">
                      <button className="status-btn booked">
                        {booking.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Past Bookings Section */}
      <div className="bookings-section">
        <h3>Past Bookings</h3>
        
        <div className="bookings-table-container">
          <div className="bookings-table">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Court</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {pastBookings.map(booking => (
                  <tr key={booking.id}>
                    <td className="user-name">{booking.user}</td>
                    <td className="court-name">{booking.court}</td>
                    <td className="booking-time">{booking.time}</td>
                    <td className="booking-status">
                      <button className={`status-btn ${booking.status.toLowerCase()}`}>
                        {booking.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacilityBookings;
