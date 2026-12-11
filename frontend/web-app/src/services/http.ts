import type { ApiErrorPayload } from '../types/api';
import { tokenStore } from './tokenStore';

/** Erreur API normalisée : le message utilisateur est affiché, jamais la trace technique. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fields: { field: string; message: string }[];

  constructor(status: number, payload?: Partial<ApiErrorPayload>) {
    super(payload?.message || 'Une erreur est survenue. Veuillez réessayer.');
    this.name = 'ApiError';
    this.status = status;
    this.code = payload?.code ?? 'UNKNOWN_ERROR';
    this.fields = payload?.fields ?? [];
  }

  fieldMessage(field: string): string | undefined {
    return this.fields.find((f) => f.field === field)?.message;
  }
}

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api/v1';

/**
 * `fixtures` : démonstration locale explicitement signalée dans l'interface.
 * `live` : API FastAPI réelle, contrats V3 inchangés.
 */
export const API_MODE: 'fixtures' | 'live' =
  import.meta.env.VITE_API_MODE === 'live' ? 'live' : 'fixtures';

export const IS_FIXTURE_MODE = API_MODE === 'fixtures';

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
  auth?: boolean;
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, signal, auth = true } = options;
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (auth) {
    const token = tokenStore.get();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if ((error as Error)?.name === 'AbortError') throw error;
    throw new ApiError(0, {
      code: 'NETWORK_ERROR',
      message: "Impossible de joindre l'API. Vérifiez que le backend FastAPI est démarré.",
    });
  }

  if (response.status === 204) return undefined as T;

  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = null;
    }
  }

  if (!response.ok) {
    const errorPayload = (payload as { error?: ApiErrorPayload } | null)?.error;
    throw new ApiError(response.status, errorPayload);
  }

  return payload as T;
}
