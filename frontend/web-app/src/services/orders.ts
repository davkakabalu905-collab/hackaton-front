import type { Order, OrderCreateItem, Paginated } from '../types/api';
import { IS_FIXTURE_MODE, request } from './http';
import { tokenStore } from './tokenStore';
import { mockBackend } from './fixtures/mockBackend';

/** Le client n'envoie que product_id + quantity : prix, stock et total sont serveur. */
export const ordersService = {
  create(items: OrderCreateItem[]): Promise<Order> {
    if (IS_FIXTURE_MODE) return mockBackend.createOrder(tokenStore.get(), items);
    return request<Order>('/orders', { method: 'POST', body: { items } });
  },
  list(): Promise<Paginated<Order>> {
    if (IS_FIXTURE_MODE) return mockBackend.listOrders(tokenStore.get());
    return request<Paginated<Order>>('/orders');
  },
  get(orderId: string): Promise<Order> {
    if (IS_FIXTURE_MODE) return mockBackend.getOrder(tokenStore.get(), orderId);
    return request<Order>(`/orders/${orderId}`);
  },
  cancel(orderId: string): Promise<Order> {
    if (IS_FIXTURE_MODE) return mockBackend.cancelOrder(tokenStore.get(), orderId);
    return request<Order>(`/orders/${orderId}/cancel`, { method: 'POST' });
  },
};
