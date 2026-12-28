import type { AuthResponse, GoogleLoginRequest, LoginRequest, SignupRequest } from '../types/auth';
import { ApiError, apiRequest } from './api/client';

export type { AuthResponse, AuthUser } from '../types/auth';

async function authenticate(path: string, body: object): Promise<AuthResponse> {
  const data = await apiRequest<AuthResponse>(path, { method: 'POST', body, auth: false });
  if (!data?.accessToken || !data?.user) {
    throw new ApiError('The server sent an unexpected response. Please try again.', 200);
  }
  return data;
}

export const loginUser = (request: LoginRequest) => authenticate('/auth/login', request);

export const signupUser = (request: SignupRequest) => authenticate('/auth/signup', request);

export const googleLogin = (request: GoogleLoginRequest) => authenticate('/auth/google', request);
