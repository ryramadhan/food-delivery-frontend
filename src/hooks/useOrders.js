import { useFetch } from './useFetch.js'; import { orderAPI } from '../api/order.api.js'; export const useOrders = (page=1) => useFetch(() => orderAPI.getMyOrders(page), [page]);
