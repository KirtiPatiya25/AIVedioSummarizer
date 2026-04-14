import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Automatically attach token to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);

// Video
export const summarizeVideo = (data) => API.post('/video/summarize', data);
export const getHistory = () => API.get('/video/history');
export const getSummary = (id) => API.get(`/video/${id}`);
export const deleteSummary = (id) => API.delete(`/video/${id}`);



