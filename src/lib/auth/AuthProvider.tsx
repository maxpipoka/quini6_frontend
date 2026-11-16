import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { getCsrfToken } from './csrf';
import type { AuthContextValue, User, LoginCredentials, ChangePasswordInput } from './types';

export const AuthContext = createContext<AuthContextValue | null>(null);

let refreshPromise: Promise<void> | null = null;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user;

  const refresh = useCallback(async () => {
    if (refreshPromise) return refreshPromise;

    // In development, skip auth check to avoid proxy issues
    if (import.meta.env.DEV) {
      setIsLoading(false);
      refreshPromise = Promise.resolve();
      return refreshPromise;
    }

    refreshPromise = (async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      try {
        const response = await fetch('/api/admin/auth/me', {
          credentials: 'include',
          headers: {
            'X-CSRF-Token': getCsrfToken() ?? '',
          },
          signal: controller.signal,
        });

        if (response.ok) {
          const data = (await response.json()) as { user: User };
          setUser(data.user);
          if (typeof window !== 'undefined') {
            window.__AUTH_USER__ = data.user;
          }
        } else {
          setUser(null);
          if (typeof window !== 'undefined') {
            window.__AUTH_USER__ = undefined;
          }
        }
      } catch {
        setUser(null);
        if (typeof window !== 'undefined') {
          window.__AUTH_USER__ = undefined;
        }
      } finally {
        clearTimeout(timeoutId);
        setIsLoading(false);
        refreshPromise = null;
      }
    })();

    return refreshPromise;
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const login = useCallback(async (creds: LoginCredentials) => {
    const response = await fetch('/api/admin/auth/login', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': getCsrfToken() ?? '',
      },
      body: JSON.stringify(creds),
    });

    if (!response.ok) {
      const error = (await response.json()) as { message?: string };
      throw new Error(error.message ?? 'Login failed');
    }

    const data = (await response.json()) as { user: User };
    setUser(data.user);
    if (typeof window !== 'undefined') {
      window.__AUTH_USER__ = data.user;
    }
  }, []);

  const logout = useCallback(async () => {
    await fetch('/api/admin/auth/logout', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'X-CSRF-Token': getCsrfToken() ?? '',
      },
    });
    setUser(null);
    if (typeof window !== 'undefined') {
      window.__AUTH_USER__ = undefined;
    }
  }, []);

  const changePassword = useCallback(async (data: ChangePasswordInput) => {
    const response = await fetch('/api/admin/auth/change-password', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': getCsrfToken() ?? '',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = (await response.json()) as { message?: string };
      throw new Error(error.message ?? 'Change password failed');
    }
  }, []);

  const value: AuthContextValue = {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    changePassword,
    refresh,
    getCsrfToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
