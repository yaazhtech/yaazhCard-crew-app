import type { UserProfile } from '../types/auth';
import { apiRequest } from './api/client';

// Sends the saved token. A 401 ends the session (handled in the API client).
export const getMyProfile = () => apiRequest<UserProfile>('/users/me');
