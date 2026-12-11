import type { CustomerTwin, CustomerTwinUpdate } from '../types/api';
import { IS_FIXTURE_MODE, request } from './http';
import { tokenStore } from './tokenStore';
import { mockBackend } from './fixtures/mockBackend';

export const customerTwinService = {
  getMine(): Promise<CustomerTwin> {
    if (IS_FIXTURE_MODE) return mockBackend.getTwin(tokenStore.get());
    return request<CustomerTwin>('/customer-twins/me');
  },
  update(body: CustomerTwinUpdate): Promise<CustomerTwin> {
    if (IS_FIXTURE_MODE) return mockBackend.updateTwin(tokenStore.get(), body);
    return request<CustomerTwin>('/customer-twins/me', { method: 'PUT', body });
  },
};
