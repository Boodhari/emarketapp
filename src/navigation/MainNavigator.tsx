import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { HomeScreen } from '@/screens/HomeScreen';
import { CategoryScreen } from '@/screens/CategoryScreen';
import { ProductDetailScreen } from '@/screens/ProductDetailScreen';
import { PostProductScreen } from '@/screens/PostProductScreen';
import { MyListingsScreen } from '@/screens/MyListingsScreen';
import { EditProductScreen } from '@/screens/EditProductScreen';
import { ChatListScreen } from '@/screens/ChatListScreen';
import { ChatThreadScreen } from '@/screens/ChatThreadScreen';
import { SellerProfileScreen } from '@/screens/SellerProfileScreen';
import { SavedScreen } from '@/screens/SavedScreen';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { COLORS } from '@/utils/constants';

export type MainStackParamList = {
  MainTabs: undefined;
  ProductDetail: { productId: string };
  Category: { categoryId?: number; categoryName?: string };
  PostProduct: undefined;
  EditProduct: { productId: string };
  ChatThread: { conversationId: string; productId: string; sellerId: string };
  SellerProfile: { userId: string };
  Settings: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  SavedTab: undefined;
  PostTab: undefined;
  ChatTab: undefined;
  ProfileTab: undefined;
};

const Stack = createStackNavigator<MainStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator: React.FC = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ color, size }) => {
        const icons: Record<string, string> = {
          HomeTab: 'home',
          SavedTab: 'heart',
          PostTab: 'plus-circle',
          ChatTab: 'message-text',
          ProfileTab: 'account',
        };
        return <Icon name={icons[route.name] || 'circle'} size={size} color={color} />;
      },
      tabBarActiveTintColor: COLORS.primary,
      tabBarInactiveTintColor: COLORS.textLight,
      tabBarStyle: {
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingTop: 4,
        paddingBottom: 4,
        height: 56,
      },
      headerShown: false,
    })}
  >
    <Tab.Screen name="HomeTab" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
    <Tab.Screen name="SavedTab" component={SavedScreen} options={{ tabBarLabel: 'Saved' }} />
    <Tab.Screen
      name="PostTab"
      component={PostProductScreen}
      options={{ tabBarLabel: 'Sell', tabBarIcon: ({ color, size }) => <Icon name="plus-circle" size={32} color={COLORS.primary} /> }}
    />
    <Tab.Screen name="ChatTab" component={ChatListScreen} options={{ tabBarLabel: 'Inbox' }} />
    <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ tabBarLabel: 'Profile' }} />
  </Tab.Navigator>
);

export const MainNavigator: React.FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: true, headerBackTitleVisible: false }}>
    <Stack.Screen name="MainTabs" component={TabNavigator} options={{ headerShown: false }} />
    <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Details' }} />
    <Stack.Screen name="Category" component={CategoryScreen} options={({ route }) => ({ title: route.params?.categoryName || 'Category' })} />
    <Stack.Screen name="PostProduct" component={PostProductScreen} options={{ title: 'Sell Item', presentation: 'modal' }} />
    <Stack.Screen name="EditProduct" component={EditProductScreen} options={{ title: 'Edit Listing' }} />
    <Stack.Screen name="ChatThread" component={ChatThreadScreen} options={{ title: 'Chat' }} />
    <Stack.Screen name="SellerProfile" component={SellerProfileScreen} options={{ title: 'Seller' }} />
    <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
  </Stack.Navigator>
);
