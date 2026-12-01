import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, DonorProfile } from '../types/index.ts';

interface AuthContextType {
  user: User | null;
  donorProfile: DonorProfile | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  demoLogin: (role: 'admin' | 'donor' | 'requester') => Promise<{ success: boolean; error?: string }>;
  registerDonor: (data: any) => Promise<{ success: boolean; error?: string }>;
  registerRequester: (data: any) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateDonorProfile: (updates: Partial<DonorProfile>) => Promise<{ success: boolean; error?: string }>;
  deleteDonorAccount: () => Promise<{ success: boolean; error?: string }>;
  refreshUser: () => Promise<void>;
  authFetch: (url: string, options?: RequestInit) => Promise<Response>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [donorProfile, setDonorProfile] = useState<DonorProfile | null>(null);
  const [token, setToken] = useState<string | null>(() => {
    return typeof window !== 'undefined' ? localStorage.getItem('lifedrop_token') : null;
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Authenticated fetch helper
  const authFetch = async (url: string, options: RequestInit = {}): Promise<Response> => {
    const headers = new Headers(options.headers || {});
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
      headers.set('Content-Type', 'application/json');
    }
    return fetch(url, { ...options, headers });
  };

  const refreshUser = async () => {
    if (!token) {
      setUser(null);
      setDonorProfile(null);
      setIsLoading(false);
      return;
    }

    try {
      const res = await authFetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setDonorProfile(data.donorProfile || null);
      } else {
        // Token invalid
        localStorage.removeItem('lifedrop_token');
        setToken(null);
        setUser(null);
        setDonorProfile(null);
      }
    } catch (err) {
      console.error('Failed to restore session:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, [token]);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Login failed' };
      }
      localStorage.setItem('lifedrop_token', data.token);
      setToken(data.token);
      setUser(data.user);
      setDonorProfile(data.donorProfile || null);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: 'Network connection error' };
    }
  };

  const demoLogin = async (role: 'admin' | 'donor' | 'requester') => {
    try {
      const res = await fetch('/api/auth/demo-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role })
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Demo login failed' };
      }
      localStorage.setItem('lifedrop_token', data.token);
      setToken(data.token);
      setUser(data.user);
      setDonorProfile(data.donorProfile || null);
      return { success: true };
    } catch (err) {
      return { success: false, error: 'Network error during demo login' };
    }
  };

  const registerDonor = async (data: any) => {
    try {
      const res = await fetch('/api/auth/register-donor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const resData = await res.json();
      if (!res.ok) {
        return { success: false, error: resData.error || 'Registration failed' };
      }
      localStorage.setItem('lifedrop_token', resData.token);
      setToken(resData.token);
      setUser(resData.user);
      setDonorProfile(resData.donorProfile);
      return { success: true };
    } catch (err) {
      return { success: false, error: 'Network connection failed' };
    }
  };

  const registerRequester = async (data: any) => {
    try {
      const res = await fetch('/api/auth/register-requester', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const resData = await res.json();
      if (!res.ok) {
        return { success: false, error: resData.error || 'Registration failed' };
      }
      localStorage.setItem('lifedrop_token', resData.token);
      setToken(resData.token);
      setUser(resData.user);
      setDonorProfile(null);
      return { success: true };
    } catch (err) {
      return { success: false, error: 'Network connection failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('lifedrop_token');
    setToken(null);
    setUser(null);
    setDonorProfile(null);
  };

  const updateDonorProfile = async (updates: Partial<DonorProfile>) => {
    try {
      const res = await authFetch('/api/donors/profile', {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Failed to update profile' };
      }
      setDonorProfile(data.donorProfile);
      return { success: true };
    } catch (err) {
      return { success: false, error: 'Network error' };
    }
  };

  const deleteDonorAccount = async () => {
    try {
      const res = await authFetch('/api/donors/account', {
        method: 'DELETE'
      });
      if (res.ok) {
        logout();
        return { success: true };
      }
      return { success: false, error: 'Failed to delete account' };
    } catch {
      return { success: false, error: 'Network error' };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        donorProfile,
        token,
        isLoading,
        login,
        demoLogin,
        registerDonor,
        registerRequester,
        logout,
        updateDonorProfile,
        deleteDonorAccount,
        refreshUser,
        authFetch
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
