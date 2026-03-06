import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
};

// ShortUrls API
export const shortUrlsAPI = {
  getAll: async () => {
    const response = await api.get('/shorturls');
    return response.data;
  },
  
  getById: async (id) => {
    const response = await api.get(`/shorturls/${id}`);
    return response.data;
  },
  
  create: async (url) => {
    const response = await api.post('/shorturls', { url });
    return response.data;
  },
  
  delete: async (id) => {
    const response = await api.delete(`/shorturls/${id}`);
    return response.data;
  },
};

// About API
export const aboutAPI = {
  get: async () => {
    const response = await api.get('/about');
    return response.data;
  },
  
  update: async (description) => {
    const response = await api.post('/about', JSON.stringify(description), {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },
};

export default api;
