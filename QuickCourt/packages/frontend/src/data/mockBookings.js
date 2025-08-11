// Mock data for bookings
export const mockBookings = [
  {
    id: 1,
    userId: 1,
    venueId: 1,
    venueName: "Central Park Sports Complex",
    courtId: 1,
    courtName: "Court A",
    sport: "Badminton",
    date: "2024-08-11",
    startTime: "18:00",
    endTime: "19:00",
    duration: 1,
    pricePerHour: 25,
    totalPrice: 25,
    status: "confirmed",
    bookingDate: "2024-08-09",
    paymentStatus: "paid",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600"
  },
  {
    id: 2,
    userId: 1,
    venueId: 2,
    venueName: "Elite Badminton Academy",
    courtId: 1,
    courtName: "Pro Court 1",
    sport: "Badminton",
    date: "2024-08-13",
    startTime: "19:00",
    endTime: "20:30",
    duration: 1.5,
    pricePerHour: 35,
    totalPrice: 52.5,
    status: "confirmed",
    bookingDate: "2024-08-10",
    paymentStatus: "paid",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600"
  },
  {
    id: 3,
    userId: 1,
    venueId: 3,
    venueName: "Community Recreation Center",
    courtId: 1,
    courtName: "Basketball Court A",
    sport: "Basketball",
    date: "2024-08-08",
    startTime: "16:00",
    endTime: "17:00",
    duration: 1,
    pricePerHour: 20,
    totalPrice: 20,
    status: "completed",
    bookingDate: "2024-08-06",
    paymentStatus: "paid",
    image: "https://images.unsplash.com/photo-1552168324-d612d77725e3?w=600"
  },
  {
    id: 4,
    userId: 1,
    venueId: 4,
    venueName: "Premier Tennis Club",
    courtId: 3,
    courtName: "Hard Court 1",
    sport: "Tennis",
    date: "2024-08-07",
    startTime: "17:00",
    endTime: "18:00",
    duration: 1,
    pricePerHour: 45,
    totalPrice: 45,
    status: "completed",
    bookingDate: "2024-08-05",
    paymentStatus: "paid",
    image: "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=600"
  },
  {
    id: 5,
    userId: 1,
    venueId: 1,
    venueName: "Central Park Sports Complex",
    courtId: 3,
    courtName: "Tennis Court 1",
    sport: "Tennis",
    date: "2024-08-15",
    startTime: "10:00",
    endTime: "11:30",
    duration: 1.5,
    pricePerHour: 35,
    totalPrice: 52.5,
    status: "confirmed",
    bookingDate: "2024-08-11",
    paymentStatus: "paid",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600"
  },
  {
    id: 6,
    userId: 1,
    venueId: 5,
    venueName: "Urban Sports Hub",
    courtId: 3,
    courtName: "Basketball Court",
    sport: "Basketball",
    date: "2024-08-16",
    startTime: "20:00",
    endTime: "21:00",
    duration: 1,
    pricePerHour: 30,
    totalPrice: 30,
    status: "confirmed",
    bookingDate: "2024-08-11",
    paymentStatus: "paid",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600"
  }
];

// Booking status options
export const bookingStatuses = {
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed',
  PENDING: 'pending'
};

// Helper functions
export const getBookingsByUserId = (userId) => {
  return mockBookings.filter(booking => booking.userId === userId);
};

export const getUpcomingBookings = (userId) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return mockBookings
    .filter(booking => booking.userId === userId)
    .filter(booking => {
      const bookingDate = new Date(booking.date);
      return bookingDate >= today && booking.status === 'confirmed';
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date));
};

export const getPastBookings = (userId) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return mockBookings
    .filter(booking => booking.userId === userId)
    .filter(booking => {
      const bookingDate = new Date(booking.date);
      return bookingDate < today || booking.status === 'completed';
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const getBookingById = (id) => {
  return mockBookings.find(booking => booking.id === parseInt(id));
};

export const canCancelBooking = (booking) => {
  if (booking.status !== 'confirmed') return false;
  
  const bookingDateTime = new Date(`${booking.date}T${booking.startTime}`);
  const now = new Date();
  const hoursUntilBooking = (bookingDateTime - now) / (1000 * 60 * 60);
  
  // Can cancel if booking is more than 2 hours away
  return hoursUntilBooking > 2;
};

export const formatBookingTime = (startTime, endTime) => {
  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };
  
  return `${formatTime(startTime)} - ${formatTime(endTime)}`;
};

export const formatBookingDate = (date) => {
  const bookingDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  if (bookingDate.getTime() === today.getTime()) {
    return 'Today';
  } else if (bookingDate.getTime() === tomorrow.getTime()) {
    return 'Tomorrow';
  } else if (bookingDate.getTime() === yesterday.getTime()) {
    return 'Yesterday';
  } else {
    return bookingDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  }
};

// Generate available time slots for a court on a specific date
export const getAvailableTimeSlots = (venueId, courtId, date) => {
  const slots = [];
  const venue = { openHours: "6:00 AM - 11:00 PM" }; // This would come from venue data
  
  // Generate hourly slots from 6 AM to 11 PM
  for (let hour = 6; hour <= 22; hour++) {
    const startTime = `${hour.toString().padStart(2, '0')}:00`;
    const endTime = `${(hour + 1).toString().padStart(2, '0')}:00`;
    
    // Check if slot is already booked
    const isBooked = mockBookings.some(booking =>
      booking.venueId === venueId &&
      booking.courtId === courtId &&
      booking.date === date &&
      booking.startTime === startTime &&
      booking.status === 'confirmed'
    );
    
    slots.push({
      startTime,
      endTime,
      available: !isBooked,
      price: 25 // This would come from court data
    });
  }
  
  return slots;
};
