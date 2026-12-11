import type { CommercialTwin } from '../types/api';
import { IS_FIXTURE_MODE, request } from './http';
import { tokenStore } from './tokenStore';
import { mockBackend } from './fixtures/mockBackend';

export const commercialTwinService = {
  get(): Promise<CommercialTwin> {
    if (IS_FIXTURE_MODE) return mockBackend.commercialTwin(tokenStore.get());
    return request<CommercialTwin>('/commercial-twin');
  },
};
