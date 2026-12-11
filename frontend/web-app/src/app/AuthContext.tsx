import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { AuthResponse, Role, User } from '../types/api';
import { authService } from '../services/auth';
import { tokenStore } from '../services/tokenStore';

type AuthStatus = 'loading' | 'anonymous' | 'authenticated';

interface AuthValue {
  status: AuthStatus;
  user: User | null;
  login: (email: string, password: string) => Promise<User>;
  register: (fullName: string, email: string, password: string) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    let alive = true;
    if (!tokenStore.get()) {
      setStatus('anonymous');
      return () => {
        alive = false;
      };
    }
    authService
      .me()
      .then((me) => {
        if (!alive) return;
        setUser(me);
        setStatus('authenticated');
      })
      .catch(() => {
        if (!alive) return;
        tokenStore.clear();
        setUser(null);
        setStatus('anonymous');
      });
    return () => {
      alive = false;
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const auth: AuthResponse = await authService.login({ email, password });
    tokenStore.set(auth.access_token);
    setUser(auth.user);
    setStatus('authenticated');
    return auth.user;
  }, []);

  const register = useCallback(async (fullName: string, email: string, password: string) => {
    const auth: AuthResponse = await authService.register({ full_name: fullName, email, password });
    tokenStore.set(auth.access_token);
    setUser(auth.user);
    setStatus('authenticated');
    return auth.user;
  }, []);

  const logout = useCallback(() => {
    tokenStore.clear();
    setUser(null);
    setStatus('anonymous');
  }, []);

  const value = useMemo<AuthValue>(() => ({ status, user, login, register, logout }), [status, user, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth doit être utilisé dans AuthProvider');
  return context;
}

export function hasRole(user: User | null, roles: Role[]): boolean {
  if (!user) return false;
  return roles.includes(user.role);
}
