
import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  login: (email: string, pass: string) => Promise<void>;
  register: (firstName: string, lastName: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('advantage_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, pass: string) => {
    // Simulation d'API
    const mockUser: UserProfile = {
      firstName: 'Utilisateur',
      lastName: 'Démo',
      email,
      credits: 50,
      plan: 'Gratuit'
    };
    localStorage.setItem('advantage_user', JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const register = async (fName: string, lName: string, email: string, pass: string) => {
    const newUser: UserProfile = {
      firstName: fName,
      lastName: lName,
      email,
      credits: 50,
      plan: 'Gratuit'
    };
    localStorage.setItem('advantage_user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem('advantage_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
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
