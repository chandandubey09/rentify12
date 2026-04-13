// ─── API Service ──────────────────────────────────────────────
// All API calls are centralised here.
// Replace BASE_URL with your real backend URL.

import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with defaults
const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// ── Request interceptor: attach JWT token ──
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('rentify_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Response interceptor: handle 401 ──
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('rentify_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Auth ──
export const authAPI = {
  login:  (data) => api.post('/auth/login', data),
  signup: (data) => api.post('/auth/signup', data),
  me:     ()     => api.get('/auth/me'),
  logout: ()     => api.post('/auth/logout'),
};

// ── Items ──
export const itemsAPI = {
  getAll:    (params) => api.get('/items', { params }),
  getById:   (id)     => api.get(`/items/${id}`),
  create:    (data)   => api.post('/items', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update:    (id, d)  => api.put(`/items/${id}`, d),
  delete:    (id)     => api.delete(`/items/${id}`),
  myItems:   ()       => api.get('/items/mine'),
  aiSuggest: ()       => api.get('/items/ai-recommended'),
};

// ── Bookings ──
export const bookingsAPI = {
  getAll:    ()       => api.get('/bookings'),
  getById:   (id)     => api.get(`/bookings/${id}`),
  create:    (data)   => api.post('/bookings', data),
  cancel:    (id)     => api.patch(`/bookings/${id}/cancel`),
  confirm:   (id)     => api.patch(`/bookings/${id}/confirm`),
};

// ── Users ──
export const usersAPI = {
  getProfile:    ()     => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  getTrustScore: ()     => api.get('/users/trust-score'),
};

// ── Reviews ──
export const reviewsAPI = {
  getForItem: (itemId) => api.get(`/reviews/item/${itemId}`),
  create:     (data)   => api.post('/reviews', data),
};

export default api;
