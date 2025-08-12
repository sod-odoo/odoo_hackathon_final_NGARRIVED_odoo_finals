const API_BASE_URL = 'http://localhost:5000/api/v1';

class ProfileService {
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
      
      // Transform backend response to match frontend expectations
      if (data.user !== undefined) {
        return {
          success: true,
          user: data.user
        };
      }
      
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

  // Get user bookings
  async getUserBookings(status = 'all', page = 1, perPage = 100) {
    try {
      const response = await fetch(
        `${this.baseURL}/profile/bookings?status=${status}&page=${page}&per_page=${perPage}`,
        {
          method: 'GET',
          headers: this.getAuthHeaders()
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Transform backend response to match frontend expectations
      if (data.bookings !== undefined) {
        return {
          success: true,
          bookings: data.bookings,
          total: data.total || 0
        };
      }
      
      return data;
    } catch (error) {
      console.error('Error fetching user bookings:', error);
      throw error;
    }
  }
}

export default new ProfileService();
