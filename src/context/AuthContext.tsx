import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (name: string, mode: 'ask' | 'help' | 'both', selectedCategories?: string[]) => void;
  logout: () => void;
  updateMode: (mode: 'ask' | 'help' | 'both') => void;
  updateCategories: (categories: string[]) => void;
  updateName: (name: string) => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial load from localStorage
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error('Failed to parse user from localStorage', e);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (name: string, mode: 'ask' | 'help' | 'both', selectedCategories: string[] = []) => {
    const newUser: User = {
      id: `user_${Date.now().toString().slice(-6)}`,
      name: name || 'Anonymous Student',
      mode,
      selectedCategories,
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateMode = (mode: 'ask' | 'help' | 'both') => {
    if (!user) return;
    const updatedUser = { ...user, mode };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const updateCategories = (selectedCategories: string[]) => {
    if (!user) return;
    const updatedUser = { ...user, selectedCategories };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const updateName = (name: string) => {
    if (!user) return;
    const updatedUser = { ...user, name: name || 'Anonymous Student' };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateMode, updateCategories, updateName, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
