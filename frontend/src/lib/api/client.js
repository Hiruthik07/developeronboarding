import axios from 'axios';
import { auth } from '../firebase/config';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json'
  }
});

client.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const api = {
  health: () => client.get('/api/health'),
  me: () => client.get('/api/auth/me'),
  notes: () => client.get('/api/items')
};
