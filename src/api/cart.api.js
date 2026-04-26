import client from './client.js';

export const cartAPI = {
  get: () => client.get('/cart'),
  add: (menuId, qty = 1) => client.post('/cart/add', { menuId, qty }),
  switchRestaurant: (menuId, qty = 1) => client.post('/cart/switch', { menuId, qty }),
  update: (itemId, qty) => client.put(`/cart/${itemId}`, { qty }),
  remove: (itemId) => client.delete(`/cart/${itemId}`),
  clear: () => client.delete('/cart/clear')
};
