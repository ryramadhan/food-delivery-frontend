import client from './client.js'; export const menuAPI = { listByRestaurant: (restaurantId) => client.get('/menus/restaurant/' + restaurantId) };
