import type { Paginated, Supplier, SupplierWrite } from '../types/api';
import { IS_FIXTURE_MODE, request } from './http';
import { tokenStore } from './tokenStore';
import { mockBackend } from './fixtures/mockBackend';

export const suppliersService = {
  list(): Promise<Paginated<Supplier>> {
    if (IS_FIXTURE_MODE) return mockBackend.listSuppliers(tokenStore.get());
    return request<Paginated<Supplier>>('/suppliers');
  },
  create(body: SupplierWrite): Promise<Supplier> {
    if (IS_FIXTURE_MODE) return mockBackend.createSupplier(tokenStore.get(), body);
    return request<Supplier>('/suppliers', { method: 'POST', body });
  },
};
