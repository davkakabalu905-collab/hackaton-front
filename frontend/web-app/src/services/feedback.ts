import type { Feedback, FeedbackWrite } from '../types/api';
import { IS_FIXTURE_MODE, request } from './http';
import { tokenStore } from './tokenStore';
import { mockBackend } from './fixtures/mockBackend';

export const feedbackService = {
  create(body: FeedbackWrite): Promise<Feedback> {
    if (IS_FIXTURE_MODE) return mockBackend.createFeedback(tokenStore.get(), body);
    return request<Feedback>('/feedback', { method: 'POST', body });
  },
};
