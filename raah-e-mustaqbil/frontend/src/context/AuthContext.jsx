import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isDemo, setIsDemo] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        const u = JSON.parse(stored);
        setUser(u);
        setIsDemo(u.isDemo === true);
      } catch {
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const data = await authService.login(email, password);
    localStorage.setItem('accessToken', data.accessToken || '');
    localStorage.setItem('refreshToken', data.refreshToken || '');
    const sessionUser = { ...data.user, isDemo: !!data.isDemo };
    localStorage.setItem('user', JSON.stringify(sessionUser));
    setUser(sessionUser);
    setIsDemo(!!data.isDemo);
    return data;
  };

  const register = async (payload) => {
    const data = await authService.register(payload);
    return data;
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setIsDemo(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isDemo,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);