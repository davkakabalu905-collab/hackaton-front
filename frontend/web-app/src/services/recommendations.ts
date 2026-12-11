import type { RecommendationRequest, RecommendationResponse } from '../types/api';
import { IS_FIXTURE_MODE, request } from './http';
import { tokenStore } from './tokenStore';
import { mockBackend } from './fixtures/mockBackend';

export const recommendationsService = {
  generate(body: RecommendationRequest = {}): Promise<RecommendationResponse> {
    if (IS_FIXTURE_MODE) return mockBackend.recommendations(tokenStore.get(), body);
    return request<RecommendationResponse>('/recommendations', { method: 'POST', body });
  },
};
