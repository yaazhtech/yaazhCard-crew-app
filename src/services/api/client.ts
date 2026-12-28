import { clearSession, getSession } from '../storage/session';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL?.replace(/\/+$/, '');
const TIMEOUT_MS = 15000;

if (!API_BASE_URL) {
  throw new Error('API base URL is not configured');
}

export class ApiError extends Error {
  // status is 0 when the server couldn't be reached
  constructor(message: string, public status: number) {
    super(message);
    this.name = 'ApiError';
  }
}

// AuthContext registers this so it can reset its state and redirect
let onSessionExpired: (() => void) | null = null;

export function setSessionExpiredHandler(handler: (() => void) | null) {
  onSessionExpired = handler;
}

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: object;
  // Set to false for endpoints that don't need a token (login, signup)
  auth?: boolean;
};

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, auth = true } = options;

  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body) headers['Content-Type'] = 'application/json';
  if (auth) {
    const session = await getSession();
    if (session) {
      headers.Authorization = `${session.tokenType || 'Bearer'} ${session.accessToken}`;
    }
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    let response: Response;
    let data: any;
    try {
      response = await fetch(`${API_BASE_URL}${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });
      // An HTML error page or empty body must not surface as "JSON Parse error".
      data = await response.json().catch(() => null);
    } catch {
      throw new ApiError("Can't reach the server. Check your connection and try again.", 0);
    }

    // Any 401 ends the stored session. With nobody signed in (e.g. a wrong
    // password), this has no effect and the error below reaches the form.
    if (response.status === 401) {
      await clearSession().catch(() => {});
      onSessionExpired?.();
    }

    if (!response.ok) {
      throw new ApiError(
        data?.message || data?.detail || `Request failed (${response.status}). Please try again.`,
        response.status,
      );
    }
    if (data === null && response.status !== 204) {
      throw new ApiError('The server sent an unexpected response. Please try again.', response.status);
    }
    return data as T;
  } finally {
    clearTimeout(timer);
  }
}
