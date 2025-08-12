const API_BASE_URL = 'http://localhost:5000/api/v1';

class VenueService {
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

  // Get all venues with filters
  async getVenues(filters = {}, page = 1, limit = 10) {
    try {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString()
      });

      // Add filters to query params
      if (filters.sport && filters.sport !== 'all') {
        queryParams.append('sport_type', filters.sport);
      }
      if (filters.location && filters.location !== 'all') {
        queryParams.append('location', filters.location);
      }
      if (filters.minPrice) {
        queryParams.append('price_min', filters.minPrice.toString());
      }
      if (filters.maxPrice) {
        queryParams.append('price_max', filters.maxPrice.toString());
      }
      if (filters.minRating) {
        queryParams.append('rating_min', filters.minRating.toString());
      }
      if (filters.searchTerm) {
        queryParams.append('name', filters.searchTerm);
      }

      const response = await fetch(
        `${this.baseURL}/venues/?${queryParams.toString()}`,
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
      if (data.venues !== undefined) {
        return {
          success: true,
          venues: data.venues,
          pagination: data.pagination,
          total: data.pagination?.total || 0
        };
      }
      
      return data;
    } catch (error) {
      console.error('Error fetching venues:', error);
      throw error;
    }
  }

  // Get venue by ID
  async getVenueById(venueId) {
    try {
      const response = await fetch(
        `${this.baseURL}/venues/${venueId}`,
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
      console.error('Error fetching venue:', error);
      throw error;
    }
  }

  // Get popular venues
  async getPopularVenues(limit = 6) {
    try {
      const response = await fetch(
        `${this.baseURL}/home/popular-venues?limit=${limit}`,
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
      if (data.data && data.data.venues !== undefined) {
        return {
          success: true,
          venues: data.data.venues,
          total: data.data.total || 0
        };
      }
      
      return data;
    } catch (error) {
      console.error('Error fetching popular venues:', error);
      throw error;
    }
  }

  // Get venues by sport
  async getVenuesBySport(sport, page = 1, limit = 10) {
    try {
      const response = await fetch(
        `${this.baseURL}/venues/sport/${sport}?page=${page}&limit=${limit}`,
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
      console.error('Error fetching venues by sport:', error);
      throw error;
    }
  }

  // Get venues by location
  async getVenuesByLocation(location, page = 1, limit = 10) {
    try {
      const response = await fetch(
        `${this.baseURL}/venues/location/${encodeURIComponent(location)}?page=${page}&limit=${limit}`,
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
      console.error('Error fetching venues by location:', error);
      throw error;
    }
  }

  // Search venues
  async searchVenues(searchTerm, page = 1, limit = 10) {
    try {
      const response = await fetch(
        `${this.baseURL}/venues/search?q=${encodeURIComponent(searchTerm)}&page=${page}&limit=${limit}`,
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
      console.error('Error searching venues:', error);
      throw error;
    }
  }

  // Get available time slots for a venue
  async getAvailableTimeSlots(venueId, date) {
    try {
      const response = await fetch(
        `${this.baseURL}/venues/${venueId}/availability?date=${date}`,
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
      console.error('Error fetching available time slots:', error);
      throw error;
    }
  }

  // Get venue reviews
  async getVenueReviews(venueId, page = 1, limit = 10) {
    try {
      const response = await fetch(
        `${this.baseURL}/venues/${venueId}/reviews?page=${page}&limit=${limit}`,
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
      console.error('Error fetching venue reviews:', error);
      throw error;
    }
  }

  // Add venue review
  async addVenueReview(venueId, reviewData) {
    try {
      const response = await fetch(
        `${this.baseURL}/venues/${venueId}/reviews`,
        {
          method: 'POST',
          headers: this.getAuthHeaders(),
          body: JSON.stringify(reviewData)
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error adding venue review:', error);
      throw error;
    }
  }

  // Get venue amenities
  async getVenueAmenities(venueId) {
    try {
      const response = await fetch(
        `${this.baseURL}/venues/${venueId}/amenities`,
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
      console.error('Error fetching venue amenities:', error);
      throw error;
    }
  }

  // Get venue courts
  async getVenueCourts(venueId) {
    try {
      const response = await fetch(
        `${this.baseURL}/venues/${venueId}/courts`,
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
      console.error('Error fetching venue courts:', error);
      throw error;
    }
  }

  // Get venue pricing
  async getVenuePricing(venueId) {
    try {
      const response = await fetch(
        `${this.baseURL}/venues/${venueId}/pricing`,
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
      console.error('Error fetching venue pricing:', error);
      throw error;
    }
  }
}

export default new VenueService();
