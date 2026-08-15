export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  city: string | null;
  allow_calls: boolean;
  allow_whatsapp: boolean;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
  sort_order: number;
}

export interface Product {
  id: string;
  seller_id: string;
  category_id: number | null;
  title: string;
  description: string | null;
  price: number;
  currency: string;
  condition: 'new' | 'used' | null;
  city: string | null;
  status: 'active' | 'sold' | 'expired' | 'removed';
  view_count: number;
  created_at: string;
  updated_at: string;
  expires_at: string | null;
  seller?: Profile;
  category?: Category;
  images?: ProductImage[];
  is_favorite?: boolean;
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  sort_order: number;
}

export interface Favorite {
  user_id: string;
  product_id: string;
  created_at: string;
  product?: Product;
}

export interface Conversation {
  id: string;
  product_id: string;
  buyer_id: string;
  seller_id: string;
  last_message_at: string;
  created_at: string;
  product?: Product;
  buyer?: Profile;
  seller?: Profile;
  last_message?: Message;
  unread_count?: number;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  body: string;
  created_at: string;
  read_at: string | null;
  sender?: Profile;
}

export interface Report {
  id: string;
  reporter_id: string;
  target_type: 'product' | 'user';
  target_id: string;
  reason: string;
  details: string | null;
  status: 'pending' | 'reviewed' | 'dismissed';
  created_at: string;
}

export interface Review {
  id: string;
  reviewer_id: string;
  seller_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  reviewer?: Profile;
}

export interface SearchFilters {
  category_id?: number;
  min_price?: number;
  max_price?: number;
  condition?: 'new' | 'used';
  city?: string;
  query?: string;
}
