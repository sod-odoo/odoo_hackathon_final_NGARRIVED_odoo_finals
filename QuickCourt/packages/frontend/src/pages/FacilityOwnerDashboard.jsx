import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import FacilityLayout from '../components/facility/FacilityLayout';
import './FacilityOwnerDashboard.css';

const FacilityOwnerDashboard = () => {
  const { isDark } = useTheme();
  const [dateRange, setDateRange] = useState('week'); // week, month, year
  
  // Placeholder data - replace with actual API calls
  const metrics = {
    totalBookings: 0,
    activeCourts: 0,
    totalEarnings: 0,
    occupancyRate: 0
  };

  // Placeholder data for charts - replace with actual API calls
  const chartData = {
    dailyBookings: [],
    monthlyBookings: [],
    peakHours: [],
    recentBookings: [],
    maintenanceSchedule: []
  };

  // KPI Card Component
  const KPICard = ({ title, value, subtitle, trend }) => (
    <div className={`kpi-card ${isDark ? 'dark' : 'light'}`}>
      <div className="kpi-header">
        <h3>{title}</h3>
        {trend && (
          <span className={`trend ${trend > 0 ? 'positive' : 'negative'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="kpi-value">{value}</div>
      {subtitle && <div className="kpi-subtitle">{subtitle}</div>}
    </div>
  );

  // Chart Component (placeholder - would use actual chart library)
  const Chart = ({ type, data, title }) => (
    <div className={`chart-container ${isDark ? 'dark' : 'light'}`}>
      <h3>{title}</h3>
      <div className="chart-placeholder">
        {/* Would implement actual chart here using Chart.js or Recharts */}
        Chart: {type}
      </div>
    </div>
  );

  return (
    <FacilityLayout>
      <div className={`facility-dashboard ${isDark ? 'dark' : 'light'}`}>
        <div className="dashboard-header">
          <div className="header-content">
            <h1>Facility Dashboard</h1>
            <p>Welcome back! Here's your facility's performance overview.</p>
          </div>
          <div className="header-actions">
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="date-range-select"
            >
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
              <option value="year">Last 12 Months</option>
            </select>
          </div>
        </div>

      {/* KPI Section */}
      <div className="kpi-grid">
        <KPICard
          title="Total Bookings"
          value={metrics.totalBookings}
          subtitle="This month"
          trend={15.8}
        />
        <KPICard
          title="Active Courts"
          value={metrics.activeCourts}
          subtitle="In operation"
        />
        <KPICard
          title="Total Earnings"
          value={`$${metrics.totalEarnings.toFixed(2)}`}
          subtitle="This month"
          trend={22.4}
        />
        <KPICard
          title="Occupancy Rate"
          value={`${metrics.occupancyRate}%`}
          subtitle="Average"
          trend={5.2}
        />
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        <Chart
          type="line"
          data={chartData.dailyBookings}
          title="Booking Trends"
        />
        <Chart
          type="bar"
          data={chartData.monthlyBookings}
          title="Revenue Overview"
        />
        <Chart
          type="heatmap"
          data={chartData.peakHours}
          title="Peak Hours"
        />
      </div>

      {/* Recent Activity Section */}
      <div className="recent-activity">
        <h2>Recent Bookings</h2>
        <div className="activity-list">
          {chartData.recentBookings.map(booking => (
            <div key={booking.id} className="activity-item">
              <div className="activity-content">
                <div className="activity-header">
                  <h4>{booking.customerName}</h4>
                  <span className={`status ${booking.status}`}>
                    {booking.status}
                  </span>
                </div>
                <p>
                  {booking.court} • {booking.sport}<br />
                  {booking.date} • {booking.time}
                </p>
              </div>
              <div className="activity-amount">
                ${booking.amount.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Maintenance Schedule */}
      <div className="maintenance-schedule">
        <h2>Upcoming Maintenance</h2>
        <div className="schedule-list">
          {chartData.maintenanceSchedule.map(schedule => (
            <div key={schedule.id} className="schedule-item">
              <div className="schedule-icon">🔧</div>
              <div className="schedule-content">
                <h4>{schedule.court}</h4>
                <p>{schedule.type}</p>
                <p className="schedule-time">
                  {schedule.date} • {schedule.time}
                </p>
              </div>
              <div className="schedule-status">
                <span className={`status ${schedule.status}`}>
                  {schedule.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </FacilityLayout>
  );
};

export default FacilityOwnerDashboard;
