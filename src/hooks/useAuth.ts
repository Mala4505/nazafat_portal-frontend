import { useState, useEffect } from 'react';
import { getStorageItem, setStorageItem, removeStorageItem } from '../utils/storage';
const AUTH_KEY = 'nazafat_auth';
const SHARED_PASSWORD = 'password123'; // In a real app, this would be handled securely

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const authStatus = getStorageItem<boolean>(AUTH_KEY, false);
    setIsAuthenticated(authStatus);
    setIsLoading(false);
  }, []);
  const login = (password: string): boolean => {
    if (password === SHARED_PASSWORD) {
      setStorageItem(AUTH_KEY, true);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };
  const logout = () => {
    removeStorageItem(AUTH_KEY);
    setIsAuthenticated(false);
  };
  return {
    isAuthenticated,
    isLoading,
    login,
    logout
  };
}