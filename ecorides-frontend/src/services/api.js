import axios from 'axios';

const API_URL = 'http://localhost:8080'; // Your backend URL

const api = axios.create({
  baseURL: API_URL,
});

// This "interceptor" automatically adds the JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- Authentication ---
export const login = (credentials) => api.post('/public/login', credentials);
export const signup = (userData) => api.post('/public/signup', userData);

// --- Rides ---
export const getAvailableRides = () => api.get('/rides/available');
export const getMyOrganizedRides = () => api.get('/rides/all');
export const createRide = (rideData) => api.post('/rides', rideData);
export const joinRide = (rideId) => api.post(`/join/rideId/${rideId}`); // Changed 'id' to 'rideId'

// Fetches rides the current user has joined (as a participant)
export const getMyJoinedRides = () => api.get('/join'); // Backend endpoint is GET /join

export default api;