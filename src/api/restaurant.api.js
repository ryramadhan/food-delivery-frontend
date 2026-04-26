import client from './client.js';

export const restaurantAPI = {
  list: (page = 1, limit = 20, city = null, search = null, cuisine = null) =>
    client.get('/restaurants', { params: { page, limit, city, search, cuisine } }),
  getDetail: (id) => client.get(`/restaurants/${id}`)
};
