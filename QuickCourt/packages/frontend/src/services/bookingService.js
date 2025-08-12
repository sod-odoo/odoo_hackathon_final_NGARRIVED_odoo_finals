const API_BASE_URL = 'http://localhost:5000/api/v1';

class BookingService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Get auth token from localStorage
  getAuthToken() {
    return localStorage.getItem('accessToken');
  }

  // Get auth headers
  getAuthHeaders() {
    const token = this.getAuthToken();
    return {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    };
  }

  // Get user's bookings
  async getUserBookings(status = 'all', page = 1, limit = 10) {
    try {
      const response = await fetch(
        `${this.baseURL}/profile/bookings?status=${status}&page=${page}&limit=${limit}`,
        {
          method: 'GET',
          headers: this.getAuthHeaders()
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching user bookings:', error);
      throw error;
    }
  }

  // Get upcoming bookings
  async getUpcomingBookings() {
    try {
      const response = await fetch(
        `${this.baseURL}/profile/bookings?status=upcoming&page=1&limit=5`,
        {
          method: 'GET',
          headers: this.getAuthHeaders()
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching upcoming bookings:', error);
      throw error;
    }
  }

  // Get past bookings
  async getPastBookings(page = 1, limit = 10) {
    try {
      const response = await fetch(
        `${this.baseURL}/profile/bookings?status=past&page=${page}&limit=${limit}`,
        {
          method: 'GET',
          headers: this.getAuthHeaders()
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching past bookings:', error);
      throw error;
    }
  }

  // Cancel a booking
  async cancelBooking(bookingId) {
    try {
      const response = await fetch(
        `${this.baseURL}/bookings/${bookingId}/cancel`,
        {
          method: 'PATCH',
          headers: this.getAuthHeaders()
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error cancelling booking:', error);
      throw error;
    }
  }

  // Get booking statistics
  async getBookingStats() {
    try {
      const response = await fetch(
        `${this.baseURL}/profile/bookings?status=all&page=1&limit=100`,
        {
          method: 'GET',
          headers: this.getAuthHeaders()
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Calculate statistics from the data
      const stats = {
        totalBookings: data.bookings?.length || 0,
        upcomingBookings: data.bookings?.filter(b => b.status === 'confirmed' && new Date(b.start_time) > new Date()).length || 0,
        completedBookings: data.bookings?.filter(b => b.status === 'completed').length || 0,
        cancelledBookings: data.bookings?.filter(b => b.status === 'cancelled').length || 0,
        totalSpent: data.bookings?.reduce((sum, b) => sum + (b.total_price || 0), 0) || 0
      };

      return stats;
    } catch (error) {
      console.error('Error fetching booking stats:', error);
      throw error;
    }
  }
}

export default new BookingService();
