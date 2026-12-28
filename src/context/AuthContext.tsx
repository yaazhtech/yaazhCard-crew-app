import { router } from 'expo-router';
import { createContext, ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';

import { setSessionExpiredHandler } from '../services/api/client';
import { clearSession, getSession, saveSession } from '../services/storage/session';
import type { AuthResponse, Session, UserResponse } from '../types/auth';
import { decodeJwt, isTokenExpired, JwtClaims, msUntilExpiry } from '../utils/jwt';

type AuthContextValue = {
  user: UserResponse | null;
  claims: JwtClaims | null;
  // true while the saved session is being restored
  isLoading: boolean;
  // true after an expired session, so screens can send the user to login
  sessionExpired: boolean;
  signIn: (response: AuthResponse) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionExpired, setSessionExpired] = useState(false);
  const signedIn = useRef(false);

  const applySession = useCallback((next: Session | null) => {
    signedIn.current = next !== null;
    setSession(next);
  }, []);

  // Ends a session that is in use and goes to login
  const expireSession = useCallback(() => {
    if (!signedIn.current) return;
    applySession(null);
    setSessionExpired(true);
    clearSession().catch(() => {});
    if (router.canDismiss()) router.dismissAll();
    router.replace('/login');
  }, [applySession]);

  // Restore on startup. The splash screen does the routing here.
  useEffect(() => {
    (async () => {
      try {
        const saved = await getSession();
        if (saved && isTokenExpired(saved.accessToken)) {
          await clearSession();
          setSessionExpired(true);
        } else {
          applySession(saved);
        }
      } catch {
        await clearSession().catch(() => {});
      } finally {
        setIsLoading(false);
      }
    })();
  }, [applySession]);

  useEffect(() => {
    setSessionExpiredHandler(expireSession);
    return () => setSessionExpiredHandler(null);
  }, [expireSession]);

  // While signed in: expire on a timer, and re-check when the app is reopened
  // (timers can be paused in the background)
  useEffect(() => {
    if (!session) return;
    const { accessToken } = session;

    const timer = setTimeout(expireSession, Math.max(msUntilExpiry(accessToken), 0));
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active' && isTokenExpired(accessToken)) expireSession();
    });

    return () => {
      clearTimeout(timer);
      subscription.remove();
    };
  }, [session, expireSession]);

  const signIn = async ({ accessToken, tokenType, user }: AuthResponse) => {
    if (isTokenExpired(accessToken)) {
      throw new Error("Couldn't start your session. Check your device's date and time.");
    }
    const next = { accessToken, tokenType: tokenType || 'Bearer', user };
    await saveSession(next);
    setSessionExpired(false);
    applySession(next);
  };

  const signOut = async () => {
    applySession(null);
    setSessionExpired(false);
    await clearSession();
  };

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        claims: session ? decodeJwt(session.accessToken) : null,
        isLoading,
        sessionExpired,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
