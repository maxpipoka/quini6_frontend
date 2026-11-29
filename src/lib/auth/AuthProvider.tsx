import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { AuthContextValue, User, LoginCredentials, LoginResponse, RefreshResponse, ChangePasswordInput } from './types';

const AuthContext = createContext<AuthContextValue | null>(null);

const REFRESH_TOKEN_KEY = 'quini6_refresh_token';
const ACCESS_TOKEN_KEY = 'quini6_access_token';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  let refreshPromise: Promise<void> | null = null;

  const isAuthenticated = !!user && !!accessToken;

  const getStoredRefreshToken = useCallback((): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }, []);

  const setStoredRefreshToken = useCallback((token: string | null) => {
    if (typeof window === 'undefined') return;
    if (token) {
      localStorage.setItem(REFRESH_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    }
  }, []);

  const clearAuth = useCallback(() => {
    setUser(null);
    setAccessToken(null);
    setStoredRefreshToken(null);
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(ACCESS_TOKEN_KEY);
      window.__AUTH_USER__ = undefined;
    }
  }, [setStoredRefreshToken]);

  const refresh = useCallback(async () => {
    if (refreshPromise) return refreshPromise;

    const storedRefreshToken = getStoredRefreshToken();
    if (!storedRefreshToken) {
      setIsLoading(false);
      return;
    }

    refreshPromise = (async () => {
      try {
        const response = await fetch('/api/admin/auth/refresh', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ refreshToken: storedRefreshToken }),
        });

        if (response.ok) {
          const data = (await response.json()) as RefreshResponse;
          setAccessToken(data.accessToken);
          if (typeof window !== 'undefined') {
            sessionStorage.setItem(ACCESS_TOKEN_KEY, data.accessToken);
          }
          setStoredRefreshToken(data.refreshToken);
          
          // Fetch user profile
          const meResponse = await fetch('/api/admin/auth/me', {
            headers: {
              'Authorization': `Bearer ${data.accessToken}`,
            },
          });
          
          if (meResponse.ok) {
            const meData = (await meResponse.json()) as { user: User };
            setUser(meData.user);
            if (typeof window !== 'undefined') {
              window.__AUTH_USER__ = meData.user;
            }
          } else {
            clearAuth();
          }
        } else {
          clearAuth();
        }
      } catch {
        clearAuth();
      } finally {
        setIsLoading(false);
        refreshPromise = null;
      }
    })();

    return refreshPromise;
  }, [getStoredRefreshToken, setStoredRefreshToken, clearAuth]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const login = useCallback(async (creds: LoginCredentials) => {
    const response = await fetch('/api/admin/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(creds),
    });

    if (!response.ok) {
      const error = (await response.json()) as { message?: string };
      throw new Error(error.message ?? 'Login failed');
    }

    const data = (await response.json()) as LoginResponse;
    setAccessToken(data.accessToken);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(ACCESS_TOKEN_KEY, data.accessToken);
    }
    setStoredRefreshToken(data.refreshToken);
    setUser(data.user);
    if (typeof window !== 'undefined') {
      window.__AUTH_USER__ = data.user;
    }
  }, [setStoredRefreshToken]);

  const logout = useCallback(async () => {
    const storedRefreshToken = getStoredRefreshToken();
    if (storedRefreshToken) {
      try {
        await fetch('/api/admin/auth/logout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ refreshToken: storedRefreshToken }),
        });
      } catch {
        // Ignore logout errors
      }
    }
    clearAuth();
  }, [getStoredRefreshToken, clearAuth]);

  const logoutAll = useCallback(async () => {
    const storedRefreshToken = getStoredRefreshToken();
    if (storedRefreshToken) {
      try {
        await fetch('/api/admin/auth/logout-all', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ refreshToken: storedRefreshToken }),
        });
      } catch {
        // Ignore logout errors
      }
    }
    clearAuth();
  }, [getStoredRefreshToken, accessToken, clearAuth]);

  const changePassword = useCallback(async (data: ChangePasswordInput) => {
    const response = await fetch('/api/admin/auth/change-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = (await response.json()) as { message?: string };
      throw new Error(error.message ?? 'Change password failed');
    }
  }, [accessToken]);

  const value: AuthContextValue = {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    logoutAll,
    changePassword,
    refresh,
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

// Helper to get access token for API calls
export function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null;
  // Access token is stored in memory via React state, but we also sync to sessionStorage for cross-tab
  return sessionStorage.getItem(ACCESS_TOKEN_KEY);
}

export function setAccessTokenForApi(token: string): void {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
}
