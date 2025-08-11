// Mock data for facility owner analytics
export const mockAnalytics = {
  kpis: {
    totalBookings: 248,
    activeCourts: 12,
    totalEarnings: 8750.50,
    averageRating: 4.7,
    totalReviews: 156,
    occupancyRate: 72 // percentage
  },

  // Daily booking trends for the past week
  dailyBookings: [
    { date: '2024-08-05', bookings: 32, earnings: 960.00 },
    { date: '2024-08-06', bookings: 38, earnings: 1140.00 },
    { date: '2024-08-07', bookings: 45, earnings: 1350.00 },
    { date: '2024-08-08', bookings: 35, earnings: 1050.00 },
    { date: '2024-08-09', bookings: 42, earnings: 1260.00 },
    { date: '2024-08-10', bookings: 48, earnings: 1440.00 },
    { date: '2024-08-11', bookings: 28, earnings: 840.00 }
  ],

  // Monthly booking trends
  monthlyBookings: [
    { month: 'Jan', bookings: 180, earnings: 5400.00 },
    { month: 'Feb', bookings: 210, earnings: 6300.00 },
    { month: 'Mar', bookings: 245, earnings: 7350.00 },
    { month: 'Apr', bookings: 225, earnings: 6750.00 },
    { month: 'May', bookings: 260, earnings: 7800.00 },
    { month: 'Jun', bookings: 280, earnings: 8400.00 },
    { month: 'Jul', bookings: 248, earnings: 7440.00 },
    { month: 'Aug', bookings: 248, earnings: 7440.00 }
  ],

  // Peak booking hours (24-hour format)
  peakHours: [
    { hour: '06:00', bookings: 15 },
    { hour: '07:00', bookings: 28 },
    { hour: '08:00', bookings: 45 },
    { hour: '09:00', bookings: 35 },
    { hour: '10:00', bookings: 25 },
    { hour: '11:00', bookings: 20 },
    { hour: '12:00', bookings: 18 },
    { hour: '13:00', bookings: 22 },
    { hour: '14:00', bookings: 30 },
    { hour: '15:00', bookings: 38 },
    { hour: '16:00', bookings: 48 },
    { hour: '17:00', bookings: 52 },
    { hour: '18:00', bookings: 58 },
    { hour: '19:00', bookings: 55 },
    { hour: '20:00', bookings: 42 },
    { hour: '21:00', bookings: 32 },
    { hour: '22:00', bookings: 18 }
  ],

  // Sport type distribution
  sportDistribution: [
    { sport: 'Badminton', bookings: 95, revenue: 2850.00 },
    { sport: 'Tennis', bookings: 82, revenue: 3690.00 },
    { sport: 'Basketball', bookings: 45, revenue: 1350.00 },
    { sport: 'Table Tennis', bookings: 26, revenue: 520.00 }
  ],

  // Court utilization
  courtUtilization: [
    { court: 'Court A', utilization: 85, revenue: 2125.00 },
    { court: 'Court B', utilization: 78, revenue: 1950.00 },
    { court: 'Tennis Court 1', utilization: 92, revenue: 3220.00 },
    { court: 'Basketball Court', utilization: 65, revenue: 1625.00 }
  ],

  // Recent bookings
  recentBookings: [
    {
      id: 1,
      customerName: 'John Doe',
      court: 'Court A',
      sport: 'Badminton',
      date: '2024-08-11',
      time: '18:00-19:00',
      amount: 25.00,
      status: 'completed'
    },
    {
      id: 2,
      customerName: 'Jane Smith',
      court: 'Tennis Court 1',
      sport: 'Tennis',
      date: '2024-08-11',
      time: '19:00-20:30',
      amount: 52.50,
      status: 'confirmed'
    },
    {
      id: 3,
      customerName: 'Mike Johnson',
      court: 'Basketball Court',
      sport: 'Basketball',
      date: '2024-08-12',
      time: '16:00-17:00',
      amount: 30.00,
      status: 'confirmed'
    }
  ],

  // Maintenance schedule
  maintenanceSchedule: [
    {
      id: 1,
      court: 'Court A',
      date: '2024-08-15',
      time: '10:00-12:00',
      type: 'Regular Maintenance',
      status: 'scheduled'
    },
    {
      id: 2,
      court: 'Tennis Court 1',
      date: '2024-08-18',
      time: '14:00-16:00',
      type: 'Deep Cleaning',
      status: 'scheduled'
    }
  ]
};

// Helper functions for analytics
export const getRevenueByDateRange = (startDate, endDate) => {
  // Implementation would filter dailyBookings by date range
  return mockAnalytics.dailyBookings
    .filter(booking => {
      const bookingDate = new Date(booking.date);
      return bookingDate >= startDate && bookingDate <= endDate;
    })
    .reduce((total, day) => total + day.earnings, 0);
};

export const getBookingsByDateRange = (startDate, endDate) => {
  return mockAnalytics.dailyBookings
    .filter(booking => {
      const bookingDate = new Date(booking.date);
      return bookingDate >= startDate && bookingDate <= endDate;
    })
    .reduce((total, day) => total + day.bookings, 0);
};

export const getPeakHours = () => {
  return mockAnalytics.peakHours
    .sort((a, b) => b.bookings - a.bookings)
    .slice(0, 5);
};

export const getCourtPerformance = () => {
  return mockAnalytics.courtUtilization
    .map(court => ({
      ...court,
      revenuePerHour: court.revenue / (court.utilization * 0.01)
    }))
    .sort((a, b) => b.revenuePerHour - a.revenuePerHour);
};

export const getMaintenanceSchedule = (startDate, endDate) => {
  return mockAnalytics.maintenanceSchedule
    .filter(schedule => {
      const scheduleDate = new Date(schedule.date);
      return scheduleDate >= startDate && scheduleDate <= endDate;
    });
};

// Calculate year-over-year growth (mock data)
export const calculateGrowth = () => {
  return {
    bookings: 15.8, // percentage
    revenue: 22.4,  // percentage
    customers: 18.2 // percentage
  };
};

// Get facility performance metrics
export const getFacilityMetrics = () => {
  const metrics = mockAnalytics.kpis;
  return {
    ...metrics,
    revenuePerCourt: metrics.totalEarnings / metrics.activeCourts,
    bookingsPerCourt: Math.round(metrics.totalBookings / metrics.activeCourts),
    averageBookingValue: metrics.totalEarnings / metrics.totalBookings
  };
};
