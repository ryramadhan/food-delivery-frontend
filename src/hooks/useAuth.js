import { useAuthStore } from '../store/authStore.js';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../api/auth.api.js';
import { useState } from 'react';

export const useAuth = () => {
  const { user, token, setAuth, logout } = useAuthStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const register = async (email, name, phone, password, passwordConfirm, role = 'customer') => {
    setLoading(true);
    setError(null);
    try {
      const response = await authAPI.register(email, name, phone, password, passwordConfirm, role);
      setAuth(response.data.user, response.data.token);
      navigate('/');
    } catch (err) {
      setError(err?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authAPI.login(email, password);
      setAuth(response.data.user, response.data.token);
      navigate('/');
    } catch (err) {
      setError(err?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return { user, token, isAuthenticated: !!token, register, login, logout: handleLogout, loading, error };
};
