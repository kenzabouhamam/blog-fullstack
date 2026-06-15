import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Injecter le token JWT dans chaque requête automatiquement
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Auth ──
export const register = (data) => API.post('/auth/register', data);
export const login    = (data) => API.post('/auth/login', data);
export const getMe    = ()     => API.get('/auth/me');

// ── Posts ──
export const getAllPosts  = ()         => API.get('/posts');
export const getPostById  = (id)       => API.get(`/posts/${id}`);
export const createPost   = (data)     => API.post('/posts', data);
export const updatePost   = (id, data) => API.put(`/posts/${id}`, data);
export const deletePost   = (id)       => API.delete(`/posts/${id}`);

export default API;
