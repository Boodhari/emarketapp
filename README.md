# EMarket - Local Classifieds Marketplace App

A cross-platform mobile marketplace app built with React Native + Expo and Supabase. Sellers post products, buyers browse and contact sellers directly via in-app chat, phone, or WhatsApp.

## Features

- **Authentication** — Email/password + Phone OTP signup/login
- **Product Listings** — Post with up to 6 photos, edit, delete, mark sold, renew expired
- **Browse & Search** — Home feed with category chips, search, filters, infinite scroll
- **Nearby Listings** — Location-based filtering using GPS
- **Product Detail** — Image gallery, seller info, view count, contact options
- **Contact Seller** — In-app chat (Supabase Realtime), phone call, WhatsApp deep link
- **Chat** — Realtime messaging with read receipts, conversation list
- **Favorites** — Heart toggle, saved tab
- **Seller Profile** — Public profile with active listings and ratings
- **Reporting** — Report listings/users with reason selection
- **Push Notifications** — Expo Notifications for new messages, favorites, expiries
- **Image Compression** — Automatic compression before upload (<500KB target)
- **Offline Cache** — AsyncStorage caching for products and feeds
- **Localization** — English + Somali language support
- **Auto-Expiry** — Daily cron job expires listings after 30 days

## Tech Stack

- **Frontend:** React Native with Expo
- **Backend:** Supabase (Postgres, Auth, Storage, Realtime)
- **State:** Zustand + React Query
- **Navigation:** React Navigation (stack + bottom tabs)
- **Images:** expo-image-picker + expo-image-manipulator + Supabase Storage
- **Push:** Expo Notifications
- **Location:** expo-location
- **i18n:** i18next + react-i18next

## Quick Start

### 1. Install dependencies

```bash
npm install
# or
yarn install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Fill in your Supabase credentials:
```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Set up Supabase

1. Create a new Supabase project
2. Open the SQL Editor and run the entire contents of `supabase/schema.sql`
3. Go to Storage → Create two public buckets:
   - `avatars`
   - `products`
4. Enable Row Level Security (already configured in schema)

### 4. Run the app

```bash
npx expo start
```

## Project Structure

```
emarket-app/
├── App.tsx                  # Entry point
├── src/
│   ├── api/                 # Supabase API layer
│   │   ├── supabase.ts
│   │   ├── auth.ts
│   │   ├── products.ts
│   │   ├── chat.ts
│   │   ├── favorites.ts
│   │   ├── reports.ts
│   │   └── profiles.ts
│   ├── components/          # Reusable UI components
│   │   ├── ProductCard.tsx
│   │   ├── CategoryChip.tsx
│   │   ├── ChatBubble.tsx
│   │   ├── Loading.tsx
│   │   └── EmptyState.tsx
│   ├── context/             # React Context
│   │   └── AuthContext.tsx
│   ├── hooks/               # Custom hooks
│   │   ├── useProducts.ts
│   │   └── useChat.ts
│   ├── i18n/                # Localization
│   │   ├── index.ts
│   │   ├── en.ts
│   │   └── so.ts
│   ├── navigation/          # Navigation setup
│   │   ├── AppNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   └── MainNavigator.tsx
│   ├── screens/             # All screens
│   │   ├── OnboardingScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── SignUpScreen.tsx
│   │   ├── OTPScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── CategoryScreen.tsx
│   │   ├── ProductDetailScreen.tsx
│   │   ├── PostProductScreen.tsx
│   │   ├── MyListingsScreen.tsx
│   │   ├── EditProductScreen.tsx
│   │   ├── ChatListScreen.tsx
│   │   ├── ChatThreadScreen.tsx
│   │   ├── SellerProfileScreen.tsx
│   │   ├── SavedScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── store/               # Zustand stores
│   │   ├── useAuthStore.ts
│   │   ├── useProductStore.ts
│   │   └── useChatStore.ts
│   ├── types/               # TypeScript types
│   │   └── index.ts
│   └── utils/               # Utilities
│       ├── constants.ts
│       ├── helpers.ts
│       ├── notifications.ts
│       ├── imageCompression.ts
│       ├── offlineCache.ts
│       └── location.ts
├── supabase/
│   └── schema.sql           # Complete database schema
├── package.json
├── app.json
├── tsconfig.json
└── babel.config.js
```

## Database Schema

### Tables
- `profiles` — User profiles (extends auth.users)
- `categories` — Product categories
- `products` — Product listings
- `product_images` — Product photos
- `favorites` — Saved listings
- `conversations` — Chat threads
- `messages` — Chat messages
- `reports` — User/listing reports
- `reviews` — Seller ratings (v2)

### Key Features
- **RLS Policies** — Secure row-level security on all tables
- **Realtime** — Live chat via Supabase Realtime
- **Cron Jobs** — Auto-expire listings daily at midnight
- **Geolocation** — Postgres earthdistance for nearby search
- **Push Triggers** — Database triggers for notifications

## API Reference

### Auth
- `signUp(email, password, fullName, phone, city)`
- `signIn(email, password)`
- `signInWithPhone(phone)`
- `verifyPhoneOTP(phone, token)`
- `signOut()`
- `resetPassword(email)`
- `updateProfile(updates)`
- `uploadAvatar(uri, userId)`

### Products
- `getProducts(filters?, page, limit)`
- `getNearbyProducts(lat, lng, radiusKm)`
- `getProductById(id)`
- `getMyListings(status?)`
- `createProduct(product, imageUris)`
- `updateProduct(id, updates)`
- `deleteProduct(id)`
- `markProductAsSold(id)`
- `renewProduct(id)`

### Chat
- `getConversations()`
- `getOrCreateConversation(productId, sellerId)`
- `getMessages(conversationId)`
- `sendMessage(conversationId, body)`
- `markMessagesAsRead(conversationId)`
- `subscribeToMessages(conversationId, callback)`
- `subscribeToConversations(userId, callback)`

### Favorites
- `getFavorites()`
- `addFavorite(productId)`
- `removeFavorite(productId)`
- `checkIsFavorite(productId)`

## Localization

The app supports English and Somali. Toggle languages in Profile → Language.

To add a new language:
1. Create `src/i18n/[lang].ts`
2. Export translations matching the keys in `en.ts`
3. Register in `src/i18n/index.ts`

## Push Notifications

Push tokens are saved to `profiles.push_token`. To send a notification:

```typescript
import { sendPushNotification } from '@/utils/notifications';
await sendPushNotification(token, 'New Message', 'You have a new message', { screen: 'ChatThread' });
```

## Offline Support

Products and feeds are cached in AsyncStorage for 5 minutes. The app will show cached data when offline.

## License

MIT
