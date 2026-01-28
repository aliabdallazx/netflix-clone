import axios from 'axios';
import { TMDB_API_KEY, TMDB_BASE_URL } from '../utils/constants';

const api = axios.create({
  baseURL: TMDB_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  params: {
    api_key: TMDB_API_KEY,
    language: 'en-US',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // You can add authentication tokens here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error('API Error:', {
      message: error.message,
      status: error.response?.status,
      url: error.config?.url,
    });

    // Handle specific error statuses
    if (error.response?.status === 401) {
      console.error('Authentication failed. Please check your API key.');
    } else if (error.response?.status === 404) {
      console.error('Resource not found.');
    } else if (error.response?.status === 429) {
      console.error('Rate limit exceeded. Please wait before making more requests.');
    }

    return Promise.reject(error);
  }
);

export { api };