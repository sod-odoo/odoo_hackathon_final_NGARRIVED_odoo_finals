import React from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/admin/AdminLayout';
import { useTheme } from '../../contexts/ThemeContext';

// Mock data - replace with actual API calls
const mockData = {
  stats: {
    totalUsers: {
      value: 1234,
      change: '+12%',
      trend: 'up'
    },
    totalFacilityOwners: {
      value: 567,
      change: '-5%',
      trend: 'down'
    },
    totalBookings: {
      value: 8901,
      change: '+8%',
      trend: 'up'
    },
    totalActiveCourts: {
      value: 345,
      change: '+3%',
      trend: 'up'
    }
  },
  activityFeed: [
    {
      id: 1,
      type: 'booking',
      title: 'Booking Created',
      time: '2 hours ago',
      description: 'New booking for tennis court at Central Park',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
          <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Z" />
        </svg>
      )
    },
    {
      id: 2,
      type: 'facility',
      title: 'Facility Approved',
      time: '5 hours ago',
      description: 'Facility approved for Westside Community Center',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
          <path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z" />
        </svg>
      )
    },
    {
      id: 3,
      type: 'user',
      title: 'User Registered',
      time: '1 day ago',
      description: 'New user registered: Sarah Miller',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
          <path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" />
        </svg>
      )
    }
  ]
};

const StatCard = ({ title, value, change, trend }) => {
  const { isDark } = useTheme();
  const trendColor = trend === 'up' ? 'text-[#078830]' : 'text-[#e72e08]';

  return (
    <div className={`flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 border ${
      isDark ? 'border-gray-700' : 'border-[#d4e2e0]'
    }`}>
      <p className={isDark ? 'text-white' : 'text-[#101817]'} className="text-base font-medium leading-normal">
        {title}
      </p>
      <p className={`tracking-light text-2xl font-bold leading-tight ${isDark ? 'text-white' : 'text-[#101817]'}`}>
        {value.toLocaleString()}
      </p>
      <p className={trendColor}>{change}</p>
    </div>
  );
};

const ChartCard = ({ title, value, change, trend, children }) => {
  const { isDark } = useTheme();
  const trendColor = trend === 'up' ? 'text-[#078830]' : 'text-[#e72e08]';

  return (
    <div className={`flex min-w-72 flex-1 flex-col gap-2 rounded-xl border ${
      isDark ? 'border-gray-700' : 'border-[#d4e2e0]'
    } p-6`}>
      <p className={isDark ? 'text-white' : 'text-[#101817]'} className="text-base font-medium leading-normal">
        {title}
      </p>
      <p className={`tracking-light text-[32px] font-bold leading-tight truncate ${
        isDark ? 'text-white' : 'text-[#101817]'
      }`}>
        {value.toLocaleString()}
      </p>
      <div className="flex gap-1">
        <p className={isDark ? 'text-gray-400' : 'text-[#5c8a83]'} className="text-base font-normal leading-normal">
          Last 7 Months
        </p>
        <p className={trendColor}>{change}</p>
      </div>
      {children}
    </div>
  );
};

const ActivityItem = ({ type, title, time, description, icon }) => {
  const { isDark } = useTheme();

  return (
    <div className="flex gap-4 px-4 py-3">
      <div className={`flex items-center justify-center rounded-lg shrink-0 size-12 ${
        isDark ? 'bg-gray-800 text-white' : 'bg-[#eaf1f0] text-[#101817]'
      }`}>
        {icon}
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <p className={isDark ? 'text-white' : 'text-[#101817]'} className="text-base font-medium leading-normal">
          {title}
        </p>
        <p className={isDark ? 'text-gray-400' : 'text-[#5c8a83]'} className="text-sm font-normal leading-normal">
          {time}
        </p>
        <p className={isDark ? 'text-gray-400' : 'text-[#5c8a83]'} className="text-sm font-normal leading-normal">
          {description}
        </p>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { isDark } = useTheme();

  return (
    <AdminLayout>
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <h2 className={`tracking-light text-[28px] font-bold leading-tight px-4 text-left pb-3 pt-5 ${
          isDark ? 'text-white' : 'text-[#101817]'
        }`}>
          Dashboard
        </h2>

        {/* Stats Cards */}
        <div className="flex flex-wrap gap-4 p-4">
          <StatCard
            title="Total Users"
            value={mockData.stats.totalUsers.value}
            change={mockData.stats.totalUsers.change}
            trend={mockData.stats.totalUsers.trend}
          />
          <StatCard
            title="Total Facility Owners"
            value={mockData.stats.totalFacilityOwners.value}
            change={mockData.stats.totalFacilityOwners.change}
            trend={mockData.stats.totalFacilityOwners.trend}
          />
          <StatCard
            title="Total Bookings"
            value={mockData.stats.totalBookings.value}
            change={mockData.stats.totalBookings.change}
            trend={mockData.stats.totalBookings.trend}
          />
          <StatCard
            title="Total Active Courts"
            value={mockData.stats.totalActiveCourts.value}
            change={mockData.stats.totalActiveCourts.change}
            trend={mockData.stats.totalActiveCourts.trend}
          />
        </div>

        {/* Charts Section */}
        <h2 className={`text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 ${
          isDark ? 'text-white' : 'text-[#101817]'
        }`}>
          Booking Activity
        </h2>

        <div className="flex flex-wrap gap-4 px-4 py-6">
          <ChartCard
            title="Booking Activity Over Time"
            value={1234}
            change="+12%"
            trend="up"
          >
            {/* Add Chart Component Here */}
            <div className="min-h-[180px] flex items-center justify-center">
              <p className={isDark ? 'text-gray-400' : 'text-[#5c8a83]'}>Chart Component Goes Here</p>
            </div>
          </ChartCard>

          <ChartCard
            title="User Registration Trends"
            value={567}
            change="+8%"
            trend="up"
          >
            {/* Add Chart Component Here */}
            <div className="min-h-[180px] flex items-center justify-center">
              <p className={isDark ? 'text-gray-400' : 'text-[#5c8a83]'}>Chart Component Goes Here</p>
            </div>
          </ChartCard>
        </div>

        {/* Quick Actions */}
        <h2 className={`text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 ${
          isDark ? 'text-white' : 'text-[#101817]'
        }`}>
          Quick Actions
        </h2>

        <div className="flex justify-stretch">
          <div className="flex flex-1 gap-3 flex-wrap px-4 py-3 justify-start">
            <button className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${
              isDark ? 'bg-blue-600 text-white' : 'bg-[#67ccbd] text-[#101817]'
            } text-sm font-bold leading-normal tracking-[0.015em]`}>
              Add New Facility
            </button>
            <button className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${
              isDark ? 'bg-gray-700 text-white' : 'bg-[#eaf1f0] text-[#101817]'
            } text-sm font-bold leading-normal tracking-[0.015em]`}>
              Generate Report
            </button>
            <button className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${
              isDark ? 'bg-gray-700 text-white' : 'bg-[#eaf1f0] text-[#101817]'
            } text-sm font-bold leading-normal tracking-[0.015em]`}>
              Send Announcement
            </button>
          </div>
        </div>

        {/* Activity Feed */}
        <h2 className={`text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 ${
          isDark ? 'text-white' : 'text-[#101817]'
        }`}>
          Latest Activity Feed
        </h2>

        <div className={isDark ? 'bg-gray-900' : 'bg-[#f9fbfb]'}>
          {mockData.activityFeed.map((activity) => (
            <ActivityItem key={activity.id} {...activity} />
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
