// API Service Layer for QuickCourt Frontend
// Handles all HTTP requests to the FastAPI backend

const API_BASE_URL = 'http://localhost:8000/api';

// Request interceptor to add auth token
const getAuthHeaders = () => {
  const token = localStorage.getItem('authToken');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

// Response interceptor to handle common errors
const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    
    // Handle specific error cases
    if (response.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('authToken');
      localStorage.removeItem('userRole');
      localStorage.removeItem('userEmail');
      window.location.href = '/login';
      throw new Error('Session expired. Please login again.');
    }
    
    if (response.status === 403) {
      throw new Error('Access denied. You do not have permission to perform this action.');
    }
    
    if (response.status === 404) {
      throw new Error('Resource not found.');
    }
    
    if (response.status >= 500) {
      throw new Error('Server error. Please try again later.');
    }
    
    // Throw error with message from server or default message
    throw new Error(errorData.detail || `Request failed with status ${response.status}`);
  }
  
  return response.json();
};

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
      ...options.headers,
    },
    ...options,
  };
  
  try {
    const response = await fetch(url, config);
    return await handleResponse(response);
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
};

// Authentication API calls
export const authAPI = {
  // Login user
  login: async (credentials) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },
  
  // Register new user
  signup: async (userData) => {
    return apiRequest('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },
  
  // Verify OTP
  verifyOTP: async (email, otp) => {
    return apiRequest('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
    });
  },
  
  // Resend OTP
  resendOTP: async (email) => {
    return apiRequest('/auth/resend-otp', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },
  
  // Google OAuth
  getGoogleAuthUrl: async () => {
    return apiRequest('/auth/google/auth-url', {
      method: 'GET',
    });
  },
  
  // Google OAuth callback
  googleOAuthCallback: async (code, state, role = 'user') => {
    const params = new URLSearchParams({ code, state, role });
    return apiRequest(`/auth/google/callback?${params.toString()}`, {
      method: 'GET',
    });
  },
  
  // Get current user profile
  getCurrentUser: async () => {
    return apiRequest('/users/me');
  },
  
  // Update user profile
  updateProfile: async (userData) => {
    return apiRequest('/users/me', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },
};

// Facilities API calls
export const facilitiesAPI = {
  // Get all facilities (public)
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/facilities${queryString ? `?${queryString}` : ''}`);
  },
  
  // Get facility by ID (public)
  getById: async (id) => {
    return apiRequest(`/facilities/${id}`);
  },
  
  // Search facilities (public)
  search: async (query, filters = {}) => {
    return apiRequest('/facilities/search', {
      method: 'POST',
      body: JSON.stringify({ query, ...filters }),
    });
  },
  
  // Get featured facilities (public)
  getFeatured: async () => {
    return apiRequest('/facilities/featured');
  },
  
  // Create new facility (owner only)
  create: async (facilityData) => {
    return apiRequest('/facilities', {
      method: 'POST',
      body: JSON.stringify(facilityData),
    });
  },
  
  // Update facility (owner only)
  update: async (id, facilityData) => {
    return apiRequest(`/facilities/${id}`, {
      method: 'PUT',
      body: JSON.stringify(facilityData),
    });
  },
  
  // Delete facility (owner only)
  delete: async (id) => {
    return apiRequest(`/facilities/${id}`, {
      method: 'DELETE',
    });
  },
  
  // Get owner's facilities
  getMyFacilities: async () => {
    return apiRequest('/facilities/my-facilities');
  },
  
  // Add court to facility (owner only)
  addCourt: async (facilityId, courtData) => {
    return apiRequest(`/facilities/${facilityId}/courts`, {
      method: 'POST',
      body: JSON.stringify(courtData),
    });
  },
  
  // Update court (owner only)
  updateCourt: async (facilityId, courtId, courtData) => {
    return apiRequest(`/facilities/${facilityId}/courts/${courtId}`, {
      method: 'PUT',
      body: JSON.stringify(courtData),
    });
  },
  
  // Delete court (owner only)
  deleteCourt: async (facilityId, courtId) => {
    return apiRequest(`/facilities/${facilityId}/courts/${courtId}`, {
      method: 'DELETE',
    });
  },
  
  // Add time slot (owner only)
  addTimeSlot: async (facilityId, courtId, timeSlotData) => {
    return apiRequest(`/facilities/${facilityId}/courts/${courtId}/time-slots`, {
      method: 'POST',
      body: JSON.stringify(timeSlotData),
    });
  },
  
  // Update time slot (owner only)
  updateTimeSlot: async (facilityId, courtId, timeSlotId, timeSlotData) => {
    return apiRequest(`/facilities/${facilityId}/courts/${courtId}/time-slots/${timeSlotId}`, {
      method: 'PUT',
      body: JSON.stringify(timeSlotData),
    });
  },
  
  // Delete time slot (owner only)
  deleteTimeSlot: async (facilityId, courtId, timeSlotId) => {
    return apiRequest(`/facilities/${facilityId}/courts/${courtId}/time-slots/${timeSlotId}`, {
      method: 'DELETE',
    });
  },
};

// Bookings API calls
export const bookingsAPI = {
  // Create new booking
  create: async (bookingData) => {
    return apiRequest('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  },
  
  // Get user's bookings
  getMyBookings: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/bookings/my-bookings${queryString ? `?${queryString}` : ''}`);
  },
  
  // Get booking by ID
  getById: async (id) => {
    return apiRequest(`/bookings/${id}`);
  },
  
  // Cancel booking
  cancel: async (id) => {
    return apiRequest(`/bookings/${id}/cancel`, {
      method: 'PUT',
    });
  },
  
  // Check court availability
  checkAvailability: async (courtId, date, timeSlot) => {
    return apiRequest('/bookings/check-availability', {
      method: 'POST',
      body: JSON.stringify({ court_id: courtId, date, time_slot: timeSlot }),
    });
  },
  
  // Get facility bookings (owner only)
  getFacilityBookings: async (facilityId, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/facilities/${facilityId}/bookings${queryString ? `?${queryString}` : ''}`);
  },
};

// Reviews API calls
export const reviewsAPI = {
  // Get reviews for a facility
  getFacilityReviews: async (facilityId, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/facilities/${facilityId}/reviews${queryString ? `?${queryString}` : ''}`);
  },
  
  // Create review
  create: async (facilityId, reviewData) => {
    return apiRequest(`/facilities/${facilityId}/reviews`, {
      method: 'POST',
      body: JSON.stringify(reviewData),
    });
  },
  
  // Update review
  update: async (facilityId, reviewId, reviewData) => {
    return apiRequest(`/facilities/${facilityId}/reviews/${reviewId}`, {
      method: 'PUT',
      body: JSON.stringify(reviewData),
    });
  },
  
  // Delete review
  delete: async (facilityId, reviewId) => {
    return apiRequest(`/facilities/${facilityId}/reviews/${reviewId}`, {
      method: 'DELETE',
    });
  },
};

// Admin API calls
export const adminAPI = {
  // Get dashboard stats
  getDashboardStats: async () => {
    return apiRequest('/admin/dashboard');
  },
  
  // Get pending facility approvals
  getPendingFacilities: async () => {
    return apiRequest('/admin/facilities/pending');
  },
  
  // Approve facility
  approveFacility: async (facilityId, comments = '') => {
    return apiRequest(`/admin/facilities/${facilityId}/approve`, {
      method: 'PUT',
      body: JSON.stringify({ comments }),
    });
  },
  
  // Reject facility
  rejectFacility: async (facilityId, comments = '') => {
    return apiRequest(`/admin/facilities/${facilityId}/reject`, {
      method: 'PUT',
      body: JSON.stringify({ comments }),
    });
  },
  
  // Get all users
  getAllUsers: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/admin/users${queryString ? `?${queryString}` : ''}`);
  },
  
  // Ban user
  banUser: async (userId) => {
    return apiRequest(`/admin/users/${userId}/ban`, {
      method: 'PUT',
    });
  },
  
  // Unban user
  unbanUser: async (userId) => {
    return apiRequest(`/admin/users/${userId}/unban`, {
      method: 'PUT',
    });
  },
  
  // Get all bookings
  getAllBookings: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/admin/bookings${queryString ? `?${queryString}` : ''}`);
  },
  
  // Get reports
  getReports: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/admin/reports${queryString ? `?${queryString}` : ''}`);
  },
};

// Utility functions
export const apiUtils = {
  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('authToken');
  },
  
  // Get user role
  getUserRole: () => {
    return localStorage.getItem('userRole');
  },
  
  // Logout user
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userFullName');
  },
  
  // Set auth token
  setAuthToken: (token) => {
    localStorage.setItem('authToken', token);
  },
  
  // Get auth token
  getAuthToken: () => {
    return localStorage.getItem('authToken');
  },
};

export default {
  auth: authAPI,
  facilities: facilitiesAPI,
  bookings: bookingsAPI,
  reviews: reviewsAPI,
  admin: adminAPI,
  utils: apiUtils,
};
