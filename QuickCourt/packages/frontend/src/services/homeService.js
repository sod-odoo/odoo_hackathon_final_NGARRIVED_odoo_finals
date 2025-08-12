const API_BASE_URL = 'http://localhost:5000/api/v1';

class HomeService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Get home page data (featured venues and popular sports)
  async getHomeData() {
    try {
      const response = await fetch(`${this.baseURL}/home/data`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching home data:', error);
      throw error;
    }
  }

  // Get popular venues
  async getPopularVenues() {
    try {
      const response = await fetch(`${this.baseURL}/home/popular-venues`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching popular venues:', error);
      throw error;
    }
  }

  // Get popular sports
  async getPopularSports() {
    try {
      const response = await fetch(`${this.baseURL}/home/popular-sports`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching popular sports:', error);
      throw error;
    }
  }
}

export default new HomeService();
