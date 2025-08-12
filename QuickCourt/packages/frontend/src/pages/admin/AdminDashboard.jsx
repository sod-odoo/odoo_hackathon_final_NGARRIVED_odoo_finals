import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import adminService from '../../services/adminService';

const StatCard = ({ title, value, change, trend, loading = false }) => {
  const { isDark } = useTheme();
  const trendColor = trend === 'up' ? 'text-[#078830]' : 'text-[#e72e08]';

  if (loading) {
    return (
      <div className={`flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 border ${
        isDark ? 'border-gray-700 bg-gray-800' : 'border-[#d4e2e0] bg-white'
      }`}>
        <div className={`h-4 bg-gray-300 rounded animate-pulse ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}></div>
        <div className={`h-8 bg-gray-300 rounded animate-pulse ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}></div>
        <div className={`h-4 bg-gray-300 rounded animate-pulse ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}></div>
      </div>
    );
  }

  return (
    <div className={`flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 border ${
      isDark ? 'border-gray-700 bg-gray-800' : 'border-[#d4e2e0] bg-white'
    }`}>
      <p className={`text-base font-medium leading-normal ${isDark ? 'text-white' : 'text-[#101817]'}`}>
        {title}
      </p>
      <p className={`tracking-light text-2xl font-bold leading-tight ${isDark ? 'text-white' : 'text-[#101817]'}`}>
        {value?.toLocaleString() || '0'}
      </p>
      {change && <p className={trendColor}>{change}</p>}
    </div>
  );
};

const ChartCard = ({ title, value, change, trend, children, loading = false }) => {
  const { isDark } = useTheme();
  const trendColor = trend === 'up' ? 'text-[#078830]' : 'text-[#e72e08]';

  if (loading) {
    return (
      <div className={`flex min-w-72 flex-1 flex-col gap-2 rounded-xl border ${
        isDark ? 'border-gray-700 bg-gray-800' : 'border-[#d4e2e0] bg-white'
      } p-6`}>
        <div className={`h-4 bg-gray-300 rounded animate-pulse ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}></div>
        <div className={`h-8 bg-gray-300 rounded animate-pulse ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}></div>
        <div className={`h-4 bg-gray-300 rounded animate-pulse ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}></div>
        <div className="min-h-[180px] flex items-center justify-center">
          <div className={`h-32 w-full bg-gray-300 rounded animate-pulse ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex min-w-72 flex-1 flex-col gap-2 rounded-xl border ${
      isDark ? 'border-gray-700 bg-gray-800' : 'border-[#d4e2e0] bg-white'
    } p-6`}>
      <p className={`text-base font-medium leading-normal ${isDark ? 'text-white' : 'text-[#101817]'}`}>
        {title}
      </p>
      <p className={`tracking-light text-[32px] font-bold leading-tight truncate ${isDark ? 'text-white' : 'text-[#101817]'}`}>
        {value?.toLocaleString() || '0'}
      </p>
      {change && (
        <div className="flex gap-1">
          <p className={`text-base font-normal leading-normal ${isDark ? 'text-gray-400' : 'text-[#5c8a83]'}`}>
            Last 7 Months
          </p>
          <p className={trendColor}>{change}</p>
        </div>
      )}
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
        <p className={`text-base font-medium leading-normal ${isDark ? 'text-white' : 'text-[#101817]'}`}>
          {title}
        </p>
        <p className={`text-sm font-normal leading-normal ${isDark ? 'text-gray-400' : 'text-[#5c8a83]'}`}>
          {time}
        </p>
        <p className={`text-sm font-normal leading-normal ${isDark ? 'text-gray-400' : 'text-[#5c8a83]'}`}>
          {description}
        </p>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { isDark } = useTheme();
  const { adminUser, logout } = useAdminAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch dashboard data from API
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await adminService.getDashboardStats();
      setDashboardData(data);
    } catch (err) {
      setError(err.message);
      console.error('Failed to fetch dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Handle retry
  const handleRetry = () => {
    fetchDashboardData();
  };

  // Handle logout
  const handleLogout = () => {
    logout();
  };

  // Show error state
  if (error) {
    return (
      <div className={`w-full max-w-[1200px] mx-auto p-6 text-center ${isDark ? 'text-white' : 'text-[#101817]'}`}>
        <div className="mb-6">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-red-600 mb-2">Dashboard Error</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
        </div>
        
        <div className="space-y-3">
          <button
            onClick={handleRetry}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
          >
            Try Again
          </button>
          
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-medium py-3 px-4 rounded-lg transition-colors"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full max-w-[1200px] mx-auto p-6 ${isDark ? 'text-white' : 'text-[#101817]'}`}>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className={`tracking-light text-[28px] font-bold leading-tight ${
            isDark ? 'text-white' : 'text-[#101817]'
          }`}>
            Dashboard
          </h2>
          {adminUser && (
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-[#5c8a83]'}`}>
              Welcome back, {adminUser.full_name}
            </p>
          )}
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchDashboardData}
            disabled={loading}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              loading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : isDark 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                  : 'bg-[#67ccbd] hover:bg-[#5bb3a4] text-[#101817]'
            }`}
          >
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-700 text-white transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="dashboard-stats mb-8">
        <StatCard
          title="Total Users"
          value={dashboardData?.stats?.total_users}
          loading={loading}
        />
        <StatCard
          title="Total Facility Owners"
          value={dashboardData?.stats?.total_facility_owners}
          loading={loading}
        />
        <StatCard
          title="Total Bookings"
          value={dashboardData?.stats?.total_bookings}
          loading={loading}
        />
        <StatCard
          title="Total Facilities"
          value={dashboardData?.stats?.total_facilities}
          loading={loading}
        />
      </div>

      {/* Additional Stats */}
      {dashboardData && (
        <div className="dashboard-stats mb-8">
          <StatCard
            title="Pending Approvals"
            value={dashboardData?.stats?.pending_facilities}
          />
          <StatCard
            title="Recent Users (7d)"
            value={dashboardData?.stats?.recent_users}
          />
          <StatCard
            title="Recent Bookings (7d)"
            value={dashboardData?.stats?.recent_bookings}
          />
          <StatCard
            title="Monthly Revenue"
            value={`$${dashboardData?.stats?.monthly_revenue?.toLocaleString() || '0'}`}
          />
        </div>
      )}

      {/* Charts Section */}
      <h2 className={`text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5 ${
        isDark ? 'text-white' : 'text-[#101817]'
      }`}>
        Analytics Overview
      </h2>

      <div className="dashboard-charts mb-8">
        <ChartCard
          title="Revenue Overview"
          value={dashboardData?.stats?.monthly_revenue || 0}
          change="+12%"
          trend="up"
          loading={loading}
        >
          <div className="min-h-[180px] flex items-center justify-center">
            <p className={isDark ? 'text-gray-400' : 'text-[#5c8a83]'}>
              {loading ? 'Loading...' : 'Revenue Chart Component'}
            </p>
          </div>
        </ChartCard>

        <ChartCard
          title="User Growth"
          value={dashboardData?.stats?.recent_users || 0}
          change="+8%"
          trend="up"
          loading={loading}
        >
          <div className="min-h-[180px] flex items-center justify-center">
            <p className={isDark ? 'text-gray-400' : 'text-[#5c8a83]'}>
              {loading ? 'Loading...' : 'User Growth Chart Component'}
            </p>
          </div>
        </ChartCard>
      </div>

      {/* Quick Actions */}
      <h2 className={`text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5 ${
        isDark ? 'text-white' : 'text-[#101817]'
      }`}>
        Quick Actions
      </h2>

      <div className="flex justify-stretch mb-8">
        <div className="flex flex-1 gap-3 flex-wrap py-3 justify-start">
          <Link to="/admin/facility-approval">
            <button className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${
              isDark ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-[#67ccbd] text-[#101817] hover:bg-[#5bb3a4]'
            } text-sm font-bold leading-normal tracking-[0.015em] transition-colors`}>
              Review Facilities
            </button>
          </Link>
          <Link to="/admin/user-management">
            <button className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${
              isDark ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-[#eaf1f0] text-[#101817] hover:bg-[#d4e2e0]'
            } text-sm font-bold leading-normal tracking-[0.015em] transition-colors`}>
              Manage Users
            </button>
          </Link>
          <button className={`flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${
            isDark ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-[#eaf1f0] text-[#101817] hover:bg-[#d4e2e0]'
          } text-sm font-bold leading-normal tracking-[0.015em] transition-colors`}>
            Generate Report
          </button>
        </div>
      </div>

      {/* Pending Facilities */}
      {dashboardData?.pending_facilities && dashboardData.pending_facilities.length > 0 && (
        <>
          <h2 className={`text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5 ${
            isDark ? 'text-white' : 'text-[#101817]'
          }`}>
            Pending Facility Approvals
          </h2>

          <div className={`rounded-lg ${
            isDark ? 'bg-gray-900 border border-gray-700' : 'bg-[#f9fbfb] border border-[#eaf1f0]'
          } mb-8`}>
            {dashboardData.pending_facilities.map((facility) => (
              <div key={facility.id} className="flex gap-4 px-4 py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                <div className="flex-1">
                  <h3 className="font-medium">{facility.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Owner: {facility.owner?.full_name || 'Unknown'}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Location: {facility.address}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link to={`/admin/facility-approval`}>
                    <button className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700">
                      Review
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Activity Feed Placeholder */}
      <h2 className={`text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5 ${
        isDark ? 'text-white' : 'text-[#101817]'
      }`}>
        Recent Activity
      </h2>

      <div className={`rounded-lg ${
        isDark ? 'bg-gray-900 border border-gray-700' : 'bg-[#f9fbfb] border border-[#eaf1f0]'
      }`}>
        <div className="p-4 text-center text-gray-500 dark:text-gray-400">
          <p>Activity feed will be populated with real-time data from the backend</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
