import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider, useAuthContext } from '@/context/AuthContext';
import { useAuthStore } from '@/store/useAuthStore';
import { Loading } from '@/components/Loading';
import { AuthNavigator } from './AuthNavigator';
import { MainNavigator } from './MainNavigator';

const RootNavigator: React.FC = () => {
  const { isReady } = useAuthContext();
  const { isAuthenticated } = useAuthStore();

  if (!isReady) {
    return <Loading />;
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

export const AppNavigator: React.FC = () => (
  <AuthProvider>
    <RootNavigator />
  </AuthProvider>
);
