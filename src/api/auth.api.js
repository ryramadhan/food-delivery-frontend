import client from './client.js';

export const authAPI = {
  register: (email, name, phone, password, passwordConfirm, role = 'customer') =>
    client.post('/auth/register', { email, name, phone, password, passwordConfirm, role }),
  login: (email, password) => client.post('/auth/login', { email, password }),
  getProfile: () => client.get('/auth/profile')
};
