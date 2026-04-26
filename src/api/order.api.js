import client from './client.js';

export const orderAPI = {
  create: (restaurantId, items, deliveryAddressId, notes) =>
    client.post('/orders', { restaurantId, items, deliveryAddressId, notes }),
  getDetail: (id) => client.get(`/orders/${id}`),
  getMyOrders: (page = 1, limit = 20) => client.get('/orders/my-orders', { params: { page, limit } }),
  cancel: (id) => client.post(`/orders/${id}/cancel`)
};
