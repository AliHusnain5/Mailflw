import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as authApi from '../api/auth';
import { ensureCsrfToken } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function restoreSession() {
      try {
        await ensureCsrfToken();
        const restoredUser = await authApi.refreshSession();
        if (!cancelled) setUser(restoredUser);
      } catch {
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setIsInitializing(false);
      }
    }

    restoreSession();
    return () => {
      cancelled = true;
    };
  }, []);

  const signIn = useCallback(async (credentials) => {
    const signedInUser = await authApi.login(credentials);
    setUser(signedInUser);
    return signedInUser;
  }, []);

  const signUp = useCallback(async (details) => {
    const result = await authApi.signup(details);
    if (result?.requiresEmailVerification) {
      return result;
    }
    setUser(result);
    return result;
  }, []);

  const signOut = useCallback(async () => {
    await authApi.logout();
    setUser(null);
  }, []);

  const setSessionUser = useCallback((nextUser) => {
    setUser(nextUser);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isInitializing,
      signIn,
      signUp,
      signOut,
      setSessionUser,
    }),
    [user, isInitializing, signIn, signUp, signOut, setSessionUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}