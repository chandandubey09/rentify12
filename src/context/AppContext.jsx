// ─── App Context ──────────────────────────────────────────────
// Provides: dark-mode toggle, current user, auth helpers

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CURRENT_USER } from '../data/dummy';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // ── Dark mode ──
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('rentify_dark');
    return saved ? JSON.parse(saved) : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('rentify_dark', JSON.stringify(dark));
  }, [dark]);

  // ── Auth ──
  // In production, replace with real JWT-based auth.
  const [user, setUser]       = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    // Simulate checking saved session
    const saved = localStorage.getItem('rentify_user');
    if (saved) setUser(JSON.parse(saved));
    setAuthLoading(false);
  }, []);

  const login = useCallback((userData) => {
    setUser(userData);
    localStorage.setItem('rentify_user', JSON.stringify(userData));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('rentify_user');
    localStorage.removeItem('rentify_token');
  }, []);

  // ── Demo quick-login ──
  const demoLogin = useCallback(() => login(CURRENT_USER), [login]);

  return (
    <AppContext.Provider value={{ dark, setDark, user, authLoading, login, logout, demoLogin }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
