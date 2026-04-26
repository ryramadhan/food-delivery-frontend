import client from './client.js';

export const searchAPI = {
  search: (keyword) => client.get('/search', { params: { q: keyword } })
};
