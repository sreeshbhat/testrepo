import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  register: (name, email, password) =>
    api.post('/auth/register', { name, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  verify: () => api.get('/auth/verify'),
};

export const getApiErrorMessage = (error, fallback = 'Request failed') => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  if (error.code === 'ERR_NETWORK') {
    return `Cannot reach backend API at ${API_URL}. Make sure the backend is running.`;
  }

  return error.message || fallback;
};

export const analyzerService = {
  uploadFile: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/analyze/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getHistory: () => api.get('/analyze/history'),
  getAnalysis: (id) => api.get(`/analyze/${id}`),
  deleteAnalysis: (id) => api.delete(`/analyze/${id}`),
  getDashboardStats: () => api.get('/analyze/stats'),
};

export default api;
