import type { InventoryItem, Paginated } from '../types/api';
import { IS_FIXTURE_MODE, request } from './http';
import { tokenStore } from './tokenStore';
import { mockBackend } from './fixtures/mockBackend';

export const inventoryService = {
  list(): Promise<Paginated<InventoryItem>> {
    if (IS_FIXTURE_MODE) return mockBackend.listInventory(tokenStore.get());
    return request<Paginated<InventoryItem>>('/inventory?limit=100&offset=0');
  },
  update(productId: string, quantity: number, reason: string): Promise<InventoryItem> {
    if (IS_FIXTURE_MODE) return mockBackend.updateInventory(tokenStore.get(), productId, quantity, reason);
    return request<InventoryItem>(`/inventory/${productId}`, { method: 'PUT', body: { quantity, reason } });
  },
};
