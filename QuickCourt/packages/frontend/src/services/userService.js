const API_BASE_URL = 'http://localhost:5000/api/v1';

class UserService {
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

  // Get user profile
  async getUserProfile() {
    try {
      const response = await fetch(
        `${this.baseURL}/profile/`,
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
      console.error('Error fetching user profile:', error);
      throw error;
    }
  }

  // Update user profile
  async updateUserProfile(profileData) {
    try {
      const response = await fetch(
        `${this.baseURL}/profile/`,
        {
          method: 'PATCH',
          headers: this.getAuthHeaders(),
          body: JSON.stringify(profileData)
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  }

  // Get user statistics
  async getUserStats() {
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
      
      // Calculate user statistics
      const stats = {
        totalBookings: data.bookings?.length || 0,
        upcomingBookings: data.bookings?.filter(b => b.status === 'confirmed' && new Date(b.start_time) > new Date()).length || 0,
        completedBookings: data.bookings?.filter(b => b.status === 'completed').length || 0,
        cancelledBookings: data.bookings?.filter(b => b.status === 'cancelled').length || 0,
        totalSpent: data.bookings?.reduce((sum, b) => sum + (b.total_price || 0), 0) || 0,
        averageRating: this.calculateAverageRating(data.bookings || []),
        favoriteSport: this.getFavoriteSport(data.bookings || []),
        memberSince: this.getMemberSince(data.bookings || [])
      };

      return stats;
    } catch (error) {
      console.error('Error fetching user stats:', error);
      throw error;
    }
  }

  // Calculate average rating from reviews
  calculateAverageRating(bookings) {
    const reviews = bookings.filter(b => b.rating);
    if (reviews.length === 0) return 0;
    
    const totalRating = reviews.reduce((sum, b) => sum + (b.rating || 0), 0);
    return Math.round((totalRating / reviews.length) * 10) / 10;
  }

  // Get favorite sport based on booking frequency
  getFavoriteSport(bookings) {
    const sportCounts = {};
    bookings.forEach(booking => {
      if (booking.sport_type) {
        sportCounts[booking.sport_type] = (sportCounts[booking.sport_type] || 0) + 1;
      }
    });

    if (Object.keys(sportCounts).length === 0) return 'None';

    const favoriteSport = Object.entries(sportCounts).reduce((a, b) => 
      sportCounts[a[0]] > sportCounts[b[0]] ? a : b
    );

    return favoriteSport[0];
  }

  // Get member since date (earliest booking)
  getMemberSince(bookings) {
    if (bookings.length === 0) return new Date().toLocaleDateString();
    
    const dates = bookings.map(b => new Date(b.created_at || b.booking_date));
    const earliestDate = new Date(Math.min(...dates));
    
    return earliestDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long'
    });
  }
}

export default new UserService();
