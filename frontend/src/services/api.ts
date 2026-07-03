import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token automatically to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  address: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export const authService = {
  async register(data: RegisterData) {
    const { data: response } = await api.post('/register', data);
    if (!response.success) throw new Error(response.message);
    return response;
  },

  async login(data: LoginData) {
    const { data: response } = await api.post('/login', data);
    if (!response.success) throw new Error(response.message);
    return response;
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return Promise.resolve();
  },
};

export default api;
