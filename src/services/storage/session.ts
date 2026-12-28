// Native session storage (Android and iOS). Web uses session.web.ts.
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

import type { Session } from '../../types/auth';

const TOKEN_KEY = 'accessToken';
const TYPE_KEY = 'tokenType';
const USER_KEY = 'user';

export async function getSession(): Promise<Session | null> {
  // Remove the unencrypted copy saved by earlier versions of the app
  await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);

  const [accessToken, tokenType, user] = await Promise.all([
    SecureStore.getItemAsync(TOKEN_KEY),
    SecureStore.getItemAsync(TYPE_KEY),
    SecureStore.getItemAsync(USER_KEY),
  ]);
  if (!accessToken || !user) return null;
  return { accessToken, tokenType: tokenType || 'Bearer', user: JSON.parse(user) };
}

export async function saveSession({ accessToken, tokenType, user }: Session): Promise<void> {
  const { id, fullName, email } = user;
  await SecureStore.setItemAsync(TOKEN_KEY, accessToken);
  await SecureStore.setItemAsync(TYPE_KEY, tokenType || 'Bearer');
  await SecureStore.setItemAsync(USER_KEY, JSON.stringify({ id, fullName, email }));
}

export async function clearSession(): Promise<void> {
  await Promise.all([TOKEN_KEY, TYPE_KEY, USER_KEY].map((key) => SecureStore.deleteItemAsync(key)));
}
