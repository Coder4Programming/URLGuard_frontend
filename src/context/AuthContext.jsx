import { createContext, useCallback, useContext, useState } from 'react';

const AuthContext = createContext(null);

const PREVIEW_STORAGE_KEY = 'urlguard_phase1_preview_session';

function loadPreviewSession() {
  try {
    const raw = sessionStorage.getItem(PREVIEW_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadPreviewSession());
  const [loading, setLoading] = useState(false);

  /**
   * Phase 1 UI Preview Sign-In.
   * Real JWT / HTTP-only cookie authentication is connected in Phase 2 & 3.
   */
  const signInPreview = useCallback(async ({ email, name, role = 'user' }) => {
    setLoading(true);
    try {
      const previewUser = {
        id: 'preview-session',
        name: name || email.split('@')[0] || 'Security Analyst',
        email,
        role,
        plan: 'Free',
        isPreviewSession: true,
      };
      sessionStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(previewUser));
      setUser(previewUser);
      return { success: true, user: previewUser };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(PREVIEW_STORAGE_KEY);
    setUser(null);
  }, []);

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'admin',
    signInPreview,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
