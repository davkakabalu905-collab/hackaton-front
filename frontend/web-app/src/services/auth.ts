import type { AuthResponse, User } from '../types/api';
import { IS_FIXTURE_MODE, request } from './http';
import { tokenStore } from './tokenStore';
import { mockBackend } from './fixtures/mockBackend';

export const authService = {
  register(body: { full_name: string; email: string; password: string }): Promise<AuthResponse> {
    if (IS_FIXTURE_MODE) return mockBackend.register(body);
    return request<AuthResponse>('/auth/register', { method: 'POST', body, auth: false });
  },
  login(body: { email: string; password: string }): Promise<AuthResponse> {
    if (IS_FIXTURE_MODE) return mockBackend.login(body);
    return request<AuthResponse>('/auth/login', { method: 'POST', body, auth: false });
  },
  me(): Promise<User> {
    if (IS_FIXTURE_MODE) return mockBackend.me(tokenStore.get());
    return request<User>('/auth/me');
  },
};
