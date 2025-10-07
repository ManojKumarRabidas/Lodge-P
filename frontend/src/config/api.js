// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// API endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: `${API_URL}/auth/login`,
    VERIFY: `${API_URL}/auth/verify`,
    LOGOUT: `${API_URL}/auth/logout`,
    REGISTER: `${API_URL}/auth/register`,
  },
  
  // Room endpoints
  ROOMS: {
    BASE: `${API_URL}/rooms`,
    FEATURED: `${API_URL}/rooms/featured`,
    BY_ID: (id) => `${API_URL}/rooms/${id}`,
  },
  
  // Booking endpoints
  BOOKINGS: {
    BASE: `${API_URL}/bookings`,
    BY_ID: (id) => `${API_URL}/bookings/${id}`,
    USER_BOOKINGS: `${API_URL}/bookings/user`,
  },
  
  // Feedback endpoints
  FEEDBACK: {
    BASE: `${API_URL}/feedback`,
    BY_ID: (id) => `${API_URL}/feedback/${id}`,
  },
  
  // Contact endpoints
  CONTACT: {
    BASE: `${API_URL}/contact`,
  },
  
  // Services endpoints
  SERVICES: {
    BASE: `${API_URL}/services`,
    BY_ID: (id) => `${API_URL}/services/${id}`,
  },
  
  // Admin endpoints
  ADMIN: {
    BASE: `${API_URL}/admin`,
    DASHBOARD: `${API_URL}/admin/dashboard`,
    USERS: `${API_URL}/admin/users`,
    BOOKINGS: `${API_URL}/admin/bookings`,
    ROOMS: `${API_URL}/admin/rooms`,
    FEEDBACK: `${API_URL}/admin/feedback`,
    CONTACTS: `${API_URL}/admin/contacts`,
    ROOM_BY_ID: (id) => `${API_URL}/admin/rooms/${id}`,
    FEEDBACK_BY_ID: (id) => `${API_URL}/admin/feedback/${id}`,
    CONTACT_BY_ID: (id) => `${API_URL}/admin/contacts/${id}`,
    BOOKING_STATUS: (id) => `${API_URL}/admin/bookings/${id}/status`,
  },
  
  // Health check
  HEALTH: `${API_BASE_URL}/health`,
}

// Helper function to create API request
export const createApiRequest = (url, options = {}) => {
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
  }
  
  return fetch(url, { ...defaultOptions, ...options })
}

// Helper function to handle API responses
export const handleApiResponse = async (response) => {
  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.message || 'API request failed')
  }
  
  return data
}

export default API_ENDPOINTS
