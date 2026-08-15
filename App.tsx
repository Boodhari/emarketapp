import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from 'react-query';
import { AppNavigator } from '@/navigation/AppNavigator';
import { registerForPushNotifications, addNotificationResponseListener } from '@/utils/notifications';
import '@/i18n';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
    },
  },
});

export default function App() {
  useEffect(() => {
    registerForPushNotifications();

    const subscription = addNotificationResponseListener((response) => {
      const data = response.notification.request.content.data;
      // Handle deep linking based on notification data
      if (data?.screen) {
        // Navigation would be handled here with a navigation ref
      }
    });

    return () => subscription.remove();
  }, []);

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <AppNavigator />
      </QueryClientProvider>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
