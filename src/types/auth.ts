export interface UserResponse {
  id: number;
  fullName: string;
  email: string;
}

export type AuthUser = UserResponse;

// GET /users/me
export interface UserProfile extends UserResponse {
  createdAt: string; // e.g. "2026-12-26T14:25:43.819027" (no time zone)
}

export interface AuthResponse {
  message: string;
  accessToken: string;
  tokenType: string;
  user: UserResponse;
}

// What is persisted on the device
export type Session = Pick<AuthResponse, 'accessToken' | 'tokenType' | 'user'>;

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest extends LoginRequest {
  fullName: string;
}

export interface GoogleLoginRequest {
  idToken: string;
}
