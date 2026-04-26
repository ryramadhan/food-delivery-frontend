import axios from 'axios';
import { useAuthStore } from '../store/authStore.js';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000
});

client.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

client.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const responseData = error?.response?.data;
    const message =
      responseData?.message ||
      error?.message ||
      'Request failed';

    const normalized = new Error(message);
    normalized.status = error?.response?.status;
    normalized.code = responseData?.code;
    normalized.data = responseData?.data;
    normalized.raw = responseData || error;
    return Promise.reject(normalized);
  }
);

export default client;
