import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/api/supabase';
import { useAuthStore } from '@/store/useAuthStore';
import { getCurrentUser } from '@/api/auth';

interface AuthContextType {
  isReady: boolean;
}

const AuthContext = createContext<AuthContextType>({ isReady: false });

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isReady, setIsReady] = useState(false);
  const { setUser, logout } = useAuthStore();

  useEffect(() => {
    const initAuth = async () => {
      const { user, error } = await getCurrentUser();
      if (user && !error) {
        setUser(user);
      } else {
        logout();
      }
      setIsReady(true);
    };

    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session) {
        const { user } = await getCurrentUser();
        setUser(user);
      } else if (event === 'SIGNED_OUT') {
        logout();
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ isReady }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);
