// Utility functions for booking management

// Format time from 24-hour to 12-hour format
export const formatTime = (time) => {
  if (!time) return '';
  
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  return `${displayHour}:${minutes} ${ampm}`;
};

// Format date for display
export const formatDate = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  if (date.getTime() === today.getTime()) {
    return 'Today';
  } else if (date.getTime() === tomorrow.getTime()) {
    return 'Tomorrow';
  } else if (date.getTime() === yesterday.getTime()) {
    return 'Yesterday';
  } else {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  }
};

// Format date and time for display
export const formatDateTime = (dateString, startTime, endTime) => {
  const date = formatDate(dateString);
  const time = `${formatTime(startTime)} - ${formatTime(endTime)}`;
  return { date, time };
};

// Calculate time until booking
export const getTimeUntilBooking = (dateString, startTime) => {
  const now = new Date();
  const bookingTime = new Date(`${dateString}T${startTime}`);
  const timeDiff = bookingTime - now;
  
  if (timeDiff <= 0) return null;
  
  const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
  
  if (days > 0) {
    return `${days} day${days > 1 ? 's' : ''}`;
  } else if (hours > 0) {
    return `${hours} hour${hours > 1 ? 's' : ''}`;
  } else {
    return `${minutes} minute${minutes > 1 ? 's' : ''}`;
  }
};

// Check if booking can be cancelled
export const canCancelBooking = (booking) => {
  if (booking.status !== 'confirmed') return false;
  
  const bookingDateTime = new Date(`${booking.date}T${booking.start_time || booking.startTime}`);
  const now = new Date();
  const hoursUntilBooking = (bookingDateTime - now) / (1000 * 60 * 60);
  
  // Can cancel if booking is more than 2 hours away
  return hoursUntilBooking > 2;
};

// Get booking status display text
export const getStatusDisplay = (status) => {
  const statusMap = {
    'confirmed': 'Confirmed',
    'cancelled': 'Cancelled',
    'completed': 'Completed',
    'pending': 'Pending'
  };
  
  return statusMap[status] || status;
};

// Get booking status color
export const getStatusColor = (status) => {
  const colorMap = {
    'confirmed': '#10B981', // green
    'cancelled': '#EF4444', // red
    'completed': '#6B7280', // gray
    'pending': '#F59E0B'    // yellow
  };
  
  return colorMap[status] || '#6B7280';
};

// Format price for display
export const formatPrice = (price) => {
  if (!price) return '$0.00';
  return `$${parseFloat(price).toFixed(2)}`;
};

// Calculate duration in hours
export const calculateDuration = (startTime, endTime) => {
  if (!startTime || !endTime) return 0;
  
  const start = new Date(`2000-01-01T${startTime}`);
  const end = new Date(`2000-01-01T${endTime}`);
  const diffMs = end - start;
  
  return Math.round((diffMs / (1000 * 60 * 60)) * 100) / 100;
};

// Get sport icon
export const getSportIcon = (sport) => {
  const sportIcons = {
    'basketball': '🏀',
    'tennis': '🎾',
    'badminton': '🏸',
    'football': '⚽',
    'volleyball': '🏐',
    'table-tennis': '🏓',
    'squash': '🎾',
    'cricket': '🏏'
  };
  
  return sportIcons[sport?.toLowerCase()] || '⚽';
};

// Filter bookings by various criteria
export const filterBookings = (bookings, filters) => {
  let filtered = [...bookings];
  
  // Status filter
  if (filters.status && filters.status !== 'all') {
    filtered = filtered.filter(booking => booking.status === filters.status);
  }
  
  // Sport filter
  if (filters.sport && filters.sport !== 'all') {
    filtered = filtered.filter(booking => 
      (booking.sport_type || booking.sport)?.toLowerCase() === filters.sport.toLowerCase()
    );
  }
  
  // Date range filter
  if (filters.dateRange) {
    const now = new Date();
    if (filters.dateRange === 'last-30-days') {
      const thirtyDaysAgo = new Date(now.setDate(now.getDate() - 30));
      filtered = filtered.filter(booking => new Date(booking.date || booking.start_time) >= thirtyDaysAgo);
    } else if (filters.dateRange === 'last-6-months') {
      const sixMonthsAgo = new Date(now.setMonth(now.getMonth() - 6));
      filtered = filtered.filter(booking => new Date(booking.date || booking.start_time) >= sixMonthsAgo);
    }
  }
  
  // Search term filter
  if (filters.searchTerm) {
    const search = filters.searchTerm.toLowerCase();
    filtered = filtered.filter(booking => 
      (booking.venue_name || booking.venueName)?.toLowerCase().includes(search) ||
      (booking.sport_type || booking.sport)?.toLowerCase().includes(search) ||
      (booking.date || booking.start_time)?.includes(search)
    );
  }
  
  return filtered;
};

// Sort bookings
export const sortBookings = (bookings, sortBy = 'date', sortOrder = 'desc') => {
  const sorted = [...bookings];
  
  sorted.sort((a, b) => {
    let aValue, bValue;
    
    switch (sortBy) {
      case 'date':
        aValue = new Date(a.date || a.start_time);
        bValue = new Date(b.date || b.start_time);
        break;
      case 'price':
        aValue = a.total_price || a.totalPrice || 0;
        bValue = b.total_price || b.totalPrice || 0;
        break;
      case 'sport':
        aValue = (a.sport_type || a.sport || '').toLowerCase();
        bValue = (b.sport_type || b.sport || '').toLowerCase();
        break;
      default:
        aValue = new Date(a.date || a.start_time);
        bValue = new Date(b.date || b.start_time);
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });
  
  return sorted;
};
