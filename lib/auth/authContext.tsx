'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AUTH_CONFIG, FEATURE_FLAGS, UserTier } from './authConfig';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  hasFeature: (feature: keyof typeof FEATURE_FLAGS.free) => boolean;
  userTier: UserTier;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('emidaddy_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (AUTH_CONFIG.testMode) {
      const testUser = AUTH_CONFIG.testUser;
      setUser(testUser);
      localStorage.setItem('emidaddy_user', JSON.stringify(testUser));
    } else {
      const newUser: User = {
        id: `user-${Date.now()}`,
        email,
        name: email.split('@')[0],
        tier: 'free',
        createdAt: new Date().toISOString()
      };
      setUser(newUser);
      localStorage.setItem('emidaddy_user', JSON.stringify(newUser));
    }
    
    setIsLoading(false);
  };

  const loginWithGoogle = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (AUTH_CONFIG.testMode) {
      const testUser = AUTH_CONFIG.testUser;
      setUser(testUser);
      localStorage.setItem('emidaddy_user', JSON.stringify(testUser));
    } else {
      const newUser: User = {
        id: `user-${Date.now()}`,
        email: 'user@gmail.com',
        name: 'Google User',
        tier: 'free',
        createdAt: new Date().toISOString()
      };
      setUser(newUser);
      localStorage.setItem('emidaddy_user', JSON.stringify(newUser));
    }
    
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('emidaddy_user');
  };

  const hasFeature = (feature: keyof typeof FEATURE_FLAGS.free): boolean => {
    if (!user) return FEATURE_FLAGS.free[feature];
    return FEATURE_FLAGS[user.tier][feature];
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        loginWithGoogle,
        logout,
        hasFeature,
        userTier: user?.tier || 'free'
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
