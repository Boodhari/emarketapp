export const COLORS = {
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  secondary: '#10B981',
  danger: '#EF4444',
  warning: '#F59E0B',
  background: '#F3F4F6',
  card: '#FFFFFF',
  text: '#1F2937',
  textLight: '#6B7280',
  border: '#E5E7EB',
  inputBg: '#F9FAFB',
};

export const CATEGORIES = [
  { id: 1, name: 'Electronics', icon: 'laptop' },
  { id: 2, name: 'Vehicles', icon: 'car' },
  { id: 3, name: 'Furniture', icon: 'couch' },
  { id: 4, name: 'Fashion', icon: 'tshirt' },
  { id: 5, name: 'Real Estate', icon: 'home' },
  { id: 6, name: 'Jobs', icon: 'briefcase' },
  { id: 7, name: 'Sports', icon: 'basketball' },
  { id: 8, name: 'Books', icon: 'book' },
  { id: 9, name: 'Toys', icon: 'gamepad' },
  { id: 10, name: 'Services', icon: 'wrench' },
];

export const CONDITIONS = [
  { value: 'new', label: 'New', color: '#10B981' },
  { value: 'used', label: 'Used', color: '#F59E0B' },
] as const;

export const REPORT_REASONS = [
  'Spam or misleading',
  'Scam or fraud',
  'Inappropriate content',
  'Counterfeit item',
  'Prohibited item',
  'Wrong category',
  'Other',
];

export const LISTING_EXPIRY_DAYS = 30;
export const MAX_IMAGES = 6;
export const MAX_IMAGE_SIZE = 500 * 1024; // 500KB
