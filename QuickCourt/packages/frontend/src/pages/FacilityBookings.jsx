import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FacilityBookings = () => {
  const navigate = useNavigate();
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [selectedFilter, setSelectedFilter] = useState('booked');

  // Mock data - replace with actual data from your backend
  const bookings = [
    {
      id: 1,
      user: 'Sophia Carter',
      court: 'Central Park Tennis Court 3',
      time: 'July 20, 2024, 10:00 AM - 11:00 AM',
      status: 'booked'
    },
    {
      id: 2,
      user: 'Ethan Clark',
      court: 'Riverside Basketball Court 1',
      time: 'July 22, 2024, 6:00 PM - 7:00 PM',
      status: 'booked'
    },
    {
      id: 3,
      user: 'Olivia Davis',
      court: 'Lakeside Volleyball Court 2',
      time: 'July 25, 2024, 4:00 PM - 5:00 PM',
      status: 'booked'
    },
    {
      id: 4,
      user: 'Liam Wilson',
      court: 'Central Park Tennis Court 1',
      time: 'July 10, 2024, 9:00 AM - 10:00 AM',
      status: 'completed'
    },
    {
      id: 5,
      user: 'Ava Martinez',
      court: 'Riverside Basketball Court 2',
      time: 'July 15, 2024, 7:00 PM - 8:00 PM',
      status: 'cancelled'
    }
  ];

  const handlePrevMonth = () => {
    setSelectedMonth(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() - 1);
      return newDate;
    });
  };

  const handleNextMonth = () => {
    setSelectedMonth(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + 1);
      return newDate;
    });
  };

  const getMonthName = (date) => {
    return date.toLocaleString('default', { month: 'long', year: 'numeric' });
  };

  const generateCalendarDays = (date) => {
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(i);
    }

    return days;
  };

  const getStatusButtonClass = (status) => {
    switch (status) {
      case 'booked':
        return 'bg-[#f1f4f3] text-[#121616]';
      case 'completed':
        return 'bg-[#66ccbd] text-[#121616]';
      case 'cancelled':
        return 'bg-[#ffd4d4] text-[#121616]';
      default:
        return 'bg-[#f1f4f3] text-[#121616]';
    }
  };

  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <p className="text-[#121616] tracking-light text-[32px] font-bold leading-tight min-w-72">
            My Bookings
          </p>
        </div>

        <h3 className="text-[#121616] text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">
          Upcoming Bookings
        </h3>

        <div className="flex gap-3 p-3 flex-wrap pr-4">
          {['booked', 'cancelled', 'completed'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedFilter(status)}
              className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#f1f4f3] pl-4 pr-2 ${
                selectedFilter === status ? 'bg-[#66ccbd]' : ''
              }`}
            >
              <p className="text-[#121616] text-sm font-medium leading-normal capitalize">
                {status}
              </p>
              <div className="text-[#121616]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
                </svg>
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 p-4">
          <div className="flex min-w-72 max-w-[336px] flex-1 flex-col gap-0.5">
            <div className="flex items-center p-1 justify-between">
              <button onClick={handlePrevMonth}>
                <div className="text-[#121616] flex size-10 items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
                  </svg>
                </div>
              </button>
              <p className="text-[#121616] text-base font-bold leading-tight flex-1 text-center pr-10">
                {getMonthName(selectedMonth)}
              </p>
            </div>
            <div className="grid grid-cols-7">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                <p key={index} className="text-[#121616] text-[13px] font-bold leading-normal tracking-[0.015em] flex h-12 w-full items-center justify-center pb-0.5">
                  {day}
                </p>
              ))}
              {generateCalendarDays(selectedMonth).map((day, index) => (
                <button
                  key={index}
                  className={`h-12 w-full text-[#121616] text-sm font-medium leading-normal ${
                    day ? 'bg-[#f1f4f3]' : ''
                  }`}
                  disabled={!day}
                >
                  <div className={`flex size-full items-center justify-center rounded-full ${
                    day === 5 ? 'bg-[#66ccbd]' : ''
                  }`}>
                    {day}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 py-3">
          <div className="flex overflow-hidden rounded-lg border border-[#dde3e3] bg-white">
            <table className="flex-1">
              <thead>
                <tr className="bg-white">
                  <th className="px-4 py-3 text-left text-[#121616] w-[400px] text-sm font-medium leading-normal">
                    User
                  </th>
                  <th className="px-4 py-3 text-left text-[#121616] w-[400px] text-sm font-medium leading-normal">
                    Court
                  </th>
                  <th className="px-4 py-3 text-left text-[#121616] w-[400px] text-sm font-medium leading-normal">
                    Time
                  </th>
                  <th className="px-4 py-3 text-left text-[#121616] w-60 text-sm font-medium leading-normal">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {bookings
                  .filter(booking => selectedFilter === 'all' || booking.status === selectedFilter)
                  .map((booking) => (
                    <tr key={booking.id} className="border-t border-t-[#dde3e3]">
                      <td className="h-[72px] px-4 py-2 w-[400px] text-[#121616] text-sm font-normal leading-normal">
                        {booking.user}
                      </td>
                      <td className="h-[72px] px-4 py-2 w-[400px] text-[#6a817e] text-sm font-normal leading-normal">
                        {booking.court}
                      </td>
                      <td className="h-[72px] px-4 py-2 w-[400px] text-[#6a817e] text-sm font-normal leading-normal">
                        {booking.time}
                      </td>
                      <td className="h-[72px] px-4 py-2 w-60 text-sm font-normal leading-normal">
                        <button className={`flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 text-sm font-medium leading-normal w-full ${getStatusButtonClass(booking.status)}`}>
                          <span className="truncate capitalize">{booking.status}</span>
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