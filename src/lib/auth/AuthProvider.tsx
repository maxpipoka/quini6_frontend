import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type {
  AuthContextValue,
  User,
  LoginCredentials,
  LoginResponse,
  RefreshResponse,
  ChangePasswordInput,
} from './types';

export const AuthContext = createContext<AuthContextValue | null>(null);

const REFRESH_TOKEN_KEY = 'quini6_refresh_token';
const ACCESS_TOKEN_KEY = 'quini6_access_token';

// These functions are now safe to call only on client-side
// The isClient state ensures we don't access storage during SSR
function getStoredRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

function setStoredRefreshToken(token: string | null): void {
  if (token) localStorage.setItem(REFRESH_TOKEN_KEY, token);
  else localStorage.removeItem(REFRESH_TOKEN_KEY);
}

function getAccessToken(): string | null {
  return sessionStorage.getItem(ACCESS_TOKEN_KEY);
}

function setAccessToken(token: string | null): void {
  if (token) sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
  else sessionStorage.removeItem(ACCESS_TOKEN_KEY);
}

function clearAuth(setUser: React.Dispatch<React.SetStateAction<User | null>>): void {
  console.log('[AuthProvider] clearAuth called');
  setUser(null);
  setStoredRefreshToken(null);
  setAccessToken(null);
  if (typeof window !== 'undefined') {
    window.__AUTH_USER__ = undefined;
    // Clear the refresh token cookie
    document.cookie = 'quini6_refresh_token=; path=/; max-age=0; SameSite=Lax';
  }
}

let refreshPromise: Promise<void> | null = null;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [accessToken, setAccessTokenState] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  const isAuthenticated = !!user;

  // Mark as client-side after mount to avoid SSR hydration mismatch
  useEffect(() => {
    setIsClient(true);
  }, []);

  const refresh = useCallback(async () => {
    if (refreshPromise) return refreshPromise;

    // Only access storage on client side
    if (!isClient) {
      setIsLoading(false);
      return;
    }

    const storedRefreshToken = getStoredRefreshToken();
    console.log('[AuthProvider] refresh called, storedRefreshToken:', !!storedRefreshToken);
    if (!storedRefreshToken) {
      console.log('[AuthProvider] No refresh token, setting isLoading=false');
      setIsLoading(false);
      return;
    }

    refreshPromise = (async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      try {
        console.log('[AuthProvider] Calling /api/admin/auth/refresh');
        const response = await fetch('/api/admin/auth/refresh', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ refreshToken: storedRefreshToken }),
          signal: controller.signal,
        });

        console.log('[AuthProvider] Refresh response status:', response.status);
        if (response.ok) {
          const data = (await response.json()) as RefreshResponse;
          console.log('[AuthProvider] Refresh success, got accessToken:', !!data.accessToken);
          setAccessToken(data.accessToken);
          if (typeof window !== 'undefined') {
            sessionStorage.setItem(ACCESS_TOKEN_KEY, data.accessToken);
          }
          setStoredRefreshToken(data.refreshToken);

          // Fetch user profile
          console.log('[AuthProvider] Calling /api/admin/auth/me');
          const meResponse = await fetch('/api/admin/auth/me', {
            headers: {
              Authorization: `Bearer ${data.accessToken}`,
            },
          });

          console.log('[AuthProvider] /me response status:', meResponse.status);
          if (meResponse.ok) {
            const meData = await meResponse.json();
            // Backend devuelve {email, isActive} O {user: {email, isActive}}
            const user = meData.user ?? meData;
            console.log('[AuthProvider] Got user:', user);
            setUser(user);
            if (typeof window !== 'undefined') {
              window.__AUTH_USER__ = user;
            }
          } else {
            console.log('[AuthProvider] /me failed, clearing auth');
            clearAuth(setUser);
          }
        } else if (response.status === 404 || response.status === 401) {
          // Backend might not have refresh endpoint (404) or refresh token invalid (401)
          // Try /me with existing access token before clearing auth
          console.log(
            '[AuthProvider] Refresh unavailable (404/401), trying /me with existing access token'
          );
          const existingAccessToken = getAccessToken();
          if (existingAccessToken) {
            try {
              const meResponse = await fetch('/api/admin/auth/me', {
                headers: {
                  Authorization: `Bearer ${existingAccessToken}`,
                },
              });
              if (meResponse.ok) {
                const meData = await meResponse.json();
                const user = meData.user ?? meData;
                console.log('[AuthProvider] /me succeeded with existing token, keeping session');
                setUser(user);
                if (typeof window !== 'undefined') {
                  window.__AUTH_USER__ = user;
                }
              } else {
                console.log('[AuthProvider] /me failed with existing token, clearing auth');
                clearAuth(setUser);
              }
            } catch {
              console.log('[AuthProvider] /me error with existing token, clearing auth');
              clearAuth(setUser);
            }
          } else {
            console.log('[AuthProvider] No existing access token, clearing auth');
            clearAuth(setUser);
          }
        } else {
          console.log('[AuthProvider] Refresh failed, clearing auth');
          clearAuth(setUser);
        }
      } catch (error) {
        console.log('[AuthProvider] Refresh error:', error);
        // On network error, try /me with existing token before clearing
        const existingAccessToken = getAccessToken();
        if (existingAccessToken) {
          try {
            const meResponse = await fetch('/api/admin/auth/me', {
              headers: {
                Authorization: `Bearer ${existingAccessToken}`,
              },
            });
            if (meResponse.ok) {
              const meData = await meResponse.json();
              const user = meData.user ?? meData;
              console.log('[AuthProvider] /me succeeded after network error, keeping session');
              setUser(user);
              if (typeof window !== 'undefined') {
                window.__AUTH_USER__ = user;
              }
            } else {
              clearAuth(setUser);
            }
          } catch {
            clearAuth(setUser);
          }
        } else {
          clearAuth(setUser);
        }
      } finally {
        clearTimeout(timeoutId);
        console.log('[AuthProvider] Refresh complete, setting isLoading=false');
        setIsLoading(false);
        refreshPromise = null;
      }
    })();

    return refreshPromise;
  }, [setStoredRefreshToken]);

  useEffect(() => {
    console.log('[AuthProvider] useEffect mount - calling refresh');
    // Skip refresh in dev mode to avoid flash - AuthProvider will get tokens from storage via login page
    if (import.meta.env.DEV) {
      console.log('[AuthProvider] Dev mode - skipping refresh, checking storage');
      // Only access storage on client side
      if (!isClient) {
        setIsLoading(false);
        return;
      }
      // Check if we already have tokens in storage (set by login page)
      const accessToken = getAccessToken();
      const refreshToken = getStoredRefreshToken();
      if (accessToken && refreshToken) {
        // Try to get user from /me
        fetch('/api/admin/auth/me', {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
          .then(async (res) => {
            if (res.ok) {
              const data = await res.json();
              // Backend devuelve {email, isActive} O {user: {email, isActive}}
              const user = data.user ?? data;
              setUser(user);
              if (typeof window !== 'undefined') {
                window.__AUTH_USER__ = user;
              }
            }
          })
          .catch(() => {
            // Ignore errors in dev
          })
          .finally(() => {
            setIsLoading(false);
          });
      } else {
        setIsLoading(false);
      }
      return;
    }
    void refresh();
  }, [refresh, isClient]);

  const login = useCallback(
    async (creds: LoginCredentials) => {
      console.log('[AuthProvider] login called with:', creds.email);
      const response = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(creds),
      });

      console.log('[AuthProvider] login response status:', response.status);
      if (!response.ok) {
        const error = (await response.json()) as { message?: string };
        console.log('[AuthProvider] login error:', error);
        throw new Error(error.message ?? 'Login failed');
      }

      const data = (await response.json()) as LoginResponse;
      console.log(
        '[AuthProvider] login success, got accessToken:',
        !!data.accessToken,
        'refreshToken:',
        !!data.refreshToken,
        'user:',
        data.user
      );
      setAccessToken(data.accessToken);
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(ACCESS_TOKEN_KEY, data.accessToken);
      }
      setStoredRefreshToken(data.refreshToken);
      setUser(data.user);
      if (typeof window !== 'undefined') {
        window.__AUTH_USER__ = data.user;
      }
    },
    [setStoredRefreshToken]
  );

  const logout = useCallback(async () => {
    console.log('[AuthProvider] logout called');
    // Only access storage on client side
    if (!isClient) return;

    const storedRefreshToken = getStoredRefreshToken();
    const storedAccessToken = getAccessToken();
    if (storedRefreshToken) {
      try {
        console.log('[AuthProvider] Calling /api/admin/auth/logout');
        await fetch('/api/admin/auth/logout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(storedAccessToken ? { Authorization: `Bearer ${storedAccessToken}` } : {}),
          },
          body: JSON.stringify({ refreshToken: storedRefreshToken }),
        });
      } catch {
        // Ignore logout errors
      }
    }
    clearAuth(setUser);
    // Redirect to login page after logout
    if (typeof window !== 'undefined') {
      window.location.href = '/admin/login';
    }
  }, [getStoredRefreshToken, isClient]);

  const logoutAll = useCallback(async () => {
    if (!isClient) return;
    const storedRefreshToken = getStoredRefreshToken();
    if (storedRefreshToken) {
      try {
        await fetch('/api/admin/auth/logout-all', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ refreshToken: storedRefreshToken }),
        });
      } catch {
        // Ignore logout errors
      }
    }
    clearAuth(setUser);
  }, [getStoredRefreshToken, accessToken, isClient]);

  const changePassword = useCallback(
    async (data: ChangePasswordInput) => {
      console.log('[AuthProvider] changePassword called');
      const response = await fetch('/api/admin/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(data),
      });

      console.log('[AuthProvider] changePassword response:', response.status);
      if (!response.ok) {
        const error = (await response.json()) as { message?: string };
        throw new Error(error.message ?? 'Change password failed');
      }
    },
    [accessToken]
  );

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
