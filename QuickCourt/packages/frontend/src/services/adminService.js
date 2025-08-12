const API_BASE_URL = 'http://localhost:5000/api/v1';

class AdminService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Get auth token from localStorage
  getAuthToken() {
    return localStorage.getItem('adminToken') || localStorage.getItem('userToken');
  }

  // Set admin token for testing (temporary method)
  setAdminToken(token) {
    localStorage.setItem('adminToken', token);
  }

  // Admin login
  async adminLogin(email, password) {
    try {
      console.log('Attempting admin login for:', email);
      const response = await fetch(`${this.baseURL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
      });

      console.log('Login response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Login failed with status:', response.status, errorData);
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Login successful, user data:', data.user);
      
      // Check if user is admin
      if (data.user.role !== 'admin') {
        throw new Error('Access denied. Admin privileges required.');
      }

      // Store tokens
      localStorage.setItem('adminToken', data.access_token);
      localStorage.setItem('refreshToken', data.refresh_token);
      console.log('Tokens stored successfully');
      
      return data;
    } catch (error) {
      console.error('Admin login failed:', error);
      throw error;
    }
  }

  // Check if user is authenticated and is admin
  async checkAdminAuth() {
    try {
      const token = this.getAuthToken();
      console.log('Checking admin auth, token exists:', !!token);
      
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`${this.baseURL}/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      });

      console.log('Profile check response status:', response.status);

      if (!response.ok) {
        throw new Error('Authentication failed');
      }

      const data = await response.json();
      console.log('Profile check successful:', data.user);
      
      if (data.user.role !== 'admin') {
        throw new Error('Admin privileges required');
      }

      return data.user;
    } catch (error) {
      console.error('Admin auth check failed:', error);
      throw error;
    }
  }

  // Logout admin
  logout() {
    console.log('Logging out admin user');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userToken');
  }

  // Make authenticated API request
  async makeRequest(endpoint, options = {}) {
    const token = this.getAuthToken();
    console.log('Making request to:', endpoint, 'Token exists:', !!token);
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers
      },
      ...options
    };

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, config);
      console.log('Request response status:', response.status);
      
      if (!response.ok) {
        if (response.status === 401) {
          // Token expired or invalid
          console.log('Token expired, logging out');
          this.logout();
          throw new Error('Authentication failed. Please login again.');
        }
        
        const errorData = await response.json().catch(() => ({}));
        console.error('API request failed:', response.status, errorData);
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('Request successful:', data);
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Get dashboard statistics
  async getDashboardStats() {
    try {
      console.log('Fetching dashboard stats...');
      const data = await this.makeRequest('/admin/dashboard');
      return data;
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
      throw new Error('Failed to load dashboard data. Please try again.');
    }
  }

  // Get pending facilities
  async getPendingFacilities(page = 1, perPage = 10) {
    try {
      const data = await this.makeRequest(`/admin/facilities/pending?page=${page}&per_page=${perPage}`);
      return data;
    } catch (error) {
      console.error('Failed to fetch pending facilities:', error);
      throw new Error('Failed to load pending facilities. Please try again.');
    }
  }

  // Approve facility
  async approveFacility(facilityId, comment = '') {
    try {
      const data = await this.makeRequest(`/admin/facilities/${facilityId}/approve`, {
        method: 'POST',
        body: JSON.stringify({ comment })
      });
      return data;
    } catch (error) {
      console.error('Failed to approve facility:', error);
      throw new Error('Failed to approve facility. Please try again.');
    }
  }

  // Reject facility
  async rejectFacility(facilityId, comment) {
    try {
      const data = await this.makeRequest(`/admin/facilities/${facilityId}/reject`, {
        method: 'POST',
        body: JSON.stringify({ comment })
      });
      return data;
    } catch (error) {
      console.error('Failed to reject facility:', error);
      throw new Error('Failed to reject facility. Please try again.');
    }
  }

  // Get users
  async getUsers(page = 1, perPage = 10, role = '', search = '') {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        per_page: perPage.toString(),
        ...(role && { role }),
        ...(search && { search })
      });
      
      const data = await this.makeRequest(`/admin/users?${params}`);
      return data;
    } catch (error) {
      console.error('Failed to fetch users:', error);
      throw new Error('Failed to load users. Please try again.');
    }
  }

  // Ban user
  async banUser(userId, reason) {
    try {
      const data = await this.makeRequest(`/admin/users/${userId}/ban`, {
        method: 'POST',
        body: JSON.stringify({ reason })
      });
      return data;
    } catch (error) {
      console.error('Failed to ban user:', error);
      throw new Error('Failed to ban user. Please try again.');
    }
  }

  // Unban user
  async unbanUser(userId) {
    try {
      const data = await this.makeRequest(`/admin/users/${userId}/unban`, {
        method: 'POST'
      });
      return data;
    } catch (error) {
      console.error('Failed to unban user:', error);
      throw new Error('Failed to unban user. Please try again.');
    }
  }

  // Get revenue analytics
  async getRevenueAnalytics(days = 30) {
    try {
      const data = await this.makeRequest(`/admin/analytics/revenue?days=${days}`);
      return data;
    } catch (error) {
      console.error('Failed to fetch revenue analytics:', error);
      throw new Error('Failed to load revenue analytics. Please try again.');
    }
  }

  // Get facility analytics
  async getFacilityAnalytics() {
    try {
      const data = await this.makeRequest('/admin/analytics/facilities');
      return data;
    } catch (error) {
      console.error('Failed to fetch facility analytics:', error);
      throw new Error('Failed to load facility analytics. Please try again.');
    }
  }

  // Update admin profile
  async updateProfile(profileData) {
    try {
      const data = await this.makeRequest('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(profileData)
      });
      return data;
    } catch (error) {
      console.error('Failed to update profile:', error);
      throw new Error('Failed to update profile. Please try again.');
    }
  }

  // Change password
  async changePassword(currentPassword, newPassword) {
    try {
      const data = await this.makeRequest('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({
          current_password: currentPassword,
          new_password: newPassword
        })
      });
      return data;
    } catch (error) {
      console.error('Failed to change password:', error);
      throw new Error('Failed to change password. Please try again.');
    }
  }
}

export default new AdminService();
