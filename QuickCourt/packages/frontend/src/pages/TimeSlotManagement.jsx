import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const TimeSlotManagement = () => {
  const { isDark } = useTheme();
  const [activeView, setActiveView] = useState('weekly');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourt, setSelectedCourt] = useState('all');

  // Mock data for court schedules
  const timeSlots = [
    '6 AM', '7 AM', '8 AM', '9 AM', '10 AM', '11 AM', '12 PM',
    '1 PM', '2 PM', '3 PM', '4 PM', '5 PM', '6 PM', '7 PM', '8 PM', '9 PM', '10 PM', '11 PM'
  ];

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const courts = [
    { id: 'all', name: 'All Courts' },
    { id: 'court1', name: 'Court 1' },
    { id: 'court2', name: 'Court 2' },
    { id: 'court3', name: 'Court 3' }
  ];

  // Mock schedule data
  const [scheduleData, setScheduleData] = useState({
    'court1': {
      'Monday': { '9 AM': 'booked', '10 AM': 'booked', '2 PM': 'maintenance' },
      'Tuesday': { '11 AM': 'booked', '3 PM': 'booked' },
      'Wednesday': { '8 AM': 'booked', '4 PM': 'booked' },
      'Thursday': { '10 AM': 'booked', '6 PM': 'booked' },
      'Friday': { '9 AM': 'booked', '7 PM': 'booked' },
      'Saturday': { '8 AM': 'booked', '9 AM': 'booked', '10 AM': 'booked' },
      'Sunday': { '11 AM': 'booked', '2 PM': 'booked' }
    },
    'court2': {
      'Monday': { '8 AM': 'booked', '11 AM': 'booked' },
      'Tuesday': { '9 AM': 'booked', '2 PM': 'booked' },
      'Wednesday': { '10 AM': 'booked', '5 PM': 'booked' },
      'Thursday': { '8 AM': 'booked', '3 PM': 'booked' },
      'Friday': { '11 AM': 'booked', '6 PM': 'booked' },
      'Saturday': { '9 AM': 'booked', '1 PM': 'booked' },
      'Sunday': { '10 AM': 'booked', '4 PM': 'booked' }
    }
  });

  const maintenanceSchedule = [
    { id: 1, title: 'Resurfacing', court: 'Court 1', date: 'July 15, 2024' },
    { id: 2, title: 'Net Replacement', court: 'Court 2', date: 'July 20, 2024' }
  ];

  const stats = {
    availableSlots: 105,
    bookedSlots: 20,
    blockedSlots: 5
  };

  const handleSlotClick = (court, day, time) => {
    const currentStatus = scheduleData[court]?.[day]?.[time];
    const newStatus = currentStatus ? undefined : 'available';
    
    setScheduleData(prev => ({
      ...prev,
      [court]: {
        ...prev[court],
        [day]: {
          ...prev[court]?.[day],
          [time]: newStatus
        }
      }
    }));
  };

  const getSlotStatus = (court, day, time) => {
    return scheduleData[court]?.[day]?.[time] || 'available';
  };

  const getSlotStatusColor = (status) => {
    switch (status) {
      case 'booked':
        return isDark ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white';
      case 'maintenance':
        return isDark ? 'bg-red-600 text-white' : 'bg-red-500 text-white';
      case 'blocked':
        return isDark ? 'bg-gray-600 text-white' : 'bg-gray-400 text-white';
      default:
        return isDark ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200';
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      {/* Header */}
      <div className={`border-b transition-colors duration-300 ${
        isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
      }`}>
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className={`text-3xl font-bold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Court Schedule
              </h1>
              <p className={`mt-2 ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Manage court schedules, set availability, and block maintenance times. Changes here directly affect player booking options.
              </p>
            </div>
            <button className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              isDark 
                ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}>
              Sync Calendar
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Search and Filters */}
        <div className="mb-6">
          <div className={`rounded-lg p-4 ${
            isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
          }`}>
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDark 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                    placeholder="Search courts or time slots"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              
              {/* Court Filter */}
              <div className="w-full md:w-48">
                <select
                  className={`block w-full px-3 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDark 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  value={selectedCourt}
                  onChange={(e) => setSelectedCourt(e.target.value)}
                >
                  {courts.map(court => (
                    <option key={court.id} value={court.id}>{court.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* View Toggle */}
        <div className="mb-6">
          <div className={`inline-flex rounded-lg border ${
            isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
          }`}>
            <button
              onClick={() => setActiveView('weekly')}
              className={`px-4 py-2 text-sm font-medium rounded-l-lg transition-colors ${
                activeView === 'weekly'
                  ? 'bg-blue-600 text-white'
                  : isDark
                    ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setActiveView('daily')}
              className={`px-4 py-2 text-sm font-medium rounded-r-lg transition-colors ${
                activeView === 'daily'
                  ? 'bg-blue-600 text-white'
                  : isDark
                    ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                    : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Daily
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Schedule Table */}
          <div className="lg:col-span-3">
            <div className={`rounded-lg overflow-hidden border ${
              isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
            }`}>
              {activeView === 'weekly' && (
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead className={isDark ? 'bg-gray-700' : 'bg-gray-50'}>
                      <tr>
                        <th className={`px-4 py-3 text-left text-sm font-medium ${
                          isDark ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          Time
                        </th>
                        {daysOfWeek.map(day => (
                          <th key={day} className={`px-4 py-3 text-left text-sm font-medium ${
                            isDark ? 'text-gray-300' : 'text-gray-700'
                          }`}>
                            {day}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {timeSlots.map(time => (
                        <tr key={time}>
                          <td className={`px-4 py-3 text-sm font-medium ${
                            isDark ? 'text-white' : 'text-gray-900'
                          }`}>
                            {time}
                          </td>
                          {daysOfWeek.map(day => {
                            const courtToShow = selectedCourt === 'all' ? 'court1' : selectedCourt;
                            const status = getSlotStatus(courtToShow, day, time);
                            return (
                              <td key={`${day}-${time}`} className="px-4 py-3">
                                <button
                                  onClick={() => handleSlotClick(courtToShow, day, time)}
                                  className={`w-full text-xs px-2 py-1 rounded transition-colors ${
                                    getSlotStatusColor(status)
                                  }`}
                                >
                                  {status === 'available' ? 'Available' : status.charAt(0).toUpperCase() + status.slice(1)}
                                </button>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Summary Stats */}
            <div className={`rounded-lg p-4 ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
            }`}>
              <h3 className={`text-lg font-bold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Summary
              </h3>
              <div className="space-y-4">
                <div className={`p-4 rounded-lg border ${
                  isDark ? 'border-gray-600' : 'border-gray-200'
                }`}>
                  <p className={`text-sm font-medium ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Available Slots
                  </p>
                  <p className={`text-2xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {stats.availableSlots}
                  </p>
                </div>
                <div className={`p-4 rounded-lg border ${
                  isDark ? 'border-gray-600' : 'border-gray-200'
                }`}>
                  <p className={`text-sm font-medium ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Booked Slots
                  </p>
                  <p className={`text-2xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {stats.bookedSlots}
                  </p>
                </div>
                <div className={`p-4 rounded-lg border ${
                  isDark ? 'border-gray-600' : 'border-gray-200'
                }`}>
                  <p className={`text-sm font-medium ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Blocked Slots
                  </p>
                  <p className={`text-2xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {stats.blockedSlots}
                  </p>
                </div>
              </div>
            </div>

            {/* Upcoming Maintenance */}
            <div className={`rounded-lg p-4 ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
            }`}>
              <h3 className={`text-lg font-bold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Upcoming Maintenance
              </h3>
              <div className="space-y-3">
                {maintenanceSchedule.map(item => (
                  <div key={item.id} className={`flex items-center gap-3 p-3 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  }`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isDark ? 'bg-gray-600' : 'bg-gray-200'
                    }`}>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}>
                        {item.title}
                      </p>
                      <p className={`text-sm ${
                        isDark ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {item.court}
                      </p>
                    </div>
                    <div>
                      <p className={`text-sm ${
                        isDark ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {item.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className={`rounded-lg p-4 ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
            }`}>
              <h3 className={`text-lg font-bold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Status Legend
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded ${
                    isDark ? 'bg-gray-700' : 'bg-gray-100'
                  }`}></div>
                  <span className={`text-sm ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Available
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-blue-500"></div>
                  <span className={`text-sm ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Booked
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-red-500"></div>
                  <span className={`text-sm ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Maintenance
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded ${
                    isDark ? 'bg-gray-600' : 'bg-gray-400'
                  }`}></div>
                  <span className={`text-sm ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Blocked
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeSlotManagement;
