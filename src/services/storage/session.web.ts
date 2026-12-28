// Web session storage. localStorage is readable by any script on the page,
// so revisit this (for example, HttpOnly cookies) before release.
import type { Session } from '../../types/auth';

const TOKEN_KEY = 'accessToken';
const TYPE_KEY = 'tokenType';
const USER_KEY = 'user';

export async function getSession(): Promise<Session | null> {
  const accessToken = localStorage.getItem(TOKEN_KEY);
  const user = localStorage.getItem(USER_KEY);
  if (!accessToken || !user) return null;
  const tokenType = localStorage.getItem(TYPE_KEY) || 'Bearer';
  return { accessToken, tokenType, user: JSON.parse(user) };
}

export async function saveSession({ accessToken, tokenType, user }: Session): Promise<void> {
  const { id, fullName, email } = user;
  localStorage.setItem(TOKEN_KEY, accessToken);
  localStorage.setItem(TYPE_KEY, tokenType || 'Bearer');
  localStorage.setItem(USER_KEY, JSON.stringify({ id, fullName, email }));
}

export async function clearSession(): Promise<void> {
  [TOKEN_KEY, TYPE_KEY, USER_KEY].forEach((key) => localStorage.removeItem(key));
}
