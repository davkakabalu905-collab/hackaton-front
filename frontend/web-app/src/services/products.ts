import type { Paginated, Product, ProductWrite } from '../types/api';
import { IS_FIXTURE_MODE, request } from './http';
import { tokenStore } from './tokenStore';
import { mockBackend } from './fixtures/mockBackend';

export interface ProductQuery {
  category?: string;
  search?: string;
  limit?: number;
  offset?: number;
}

/** Seuls `category`, `search`, `limit`, `offset` existent dans le contrat V3. */
export const productsService = {
  list(query: ProductQuery = {}): Promise<Paginated<Product>> {
    if (IS_FIXTURE_MODE) return mockBackend.listProducts(query);
    const params = new URLSearchParams();
    if (query.category) params.set('category', query.category);
    if (query.search) params.set('search', query.search);
    params.set('limit', String(query.limit ?? 20));
    params.set('offset', String(query.offset ?? 0));
    return request<Paginated<Product>>(`/products?${params.toString()}`, { auth: false });
  },
  get(productId: string): Promise<Product> {
    if (IS_FIXTURE_MODE) return mockBackend.getProduct(productId);
    return request<Product>(`/products/${productId}`, { auth: false });
  },
  create(body: ProductWrite): Promise<Product> {
    if (IS_FIXTURE_MODE) return mockBackend.createProduct(tokenStore.get(), body);
    return request<Product>('/products', { method: 'POST', body });
  },
  update(productId: string, body: ProductWrite): Promise<Product> {
    if (IS_FIXTURE_MODE) return mockBackend.updateProduct(tokenStore.get(), productId, body);
    return request<Product>(`/products/${productId}`, { method: 'PUT', body });
  },
};
