import { formatDistanceToNow, format } from 'date-fns';

export const formatRelativeTime = (date: string | Date): string => {
  try {
    return formatDistanceToNow(new Date(date), { addSuffix: true });
  } catch {
    return 'Unknown date';
  }
};

export const formatDate = (date: string | Date, fmt = 'MMM d, yyyy'): string => {
  try {
    return format(new Date(date), fmt);
  } catch {
    return 'Unknown date';
  }
};

export const formatPrice = (price: number, currency = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
};

export const compressImage = async (uri: string, maxSize = 500 * 1024): Promise<string> => {
  // In production, use expo-image-manipulator
  // For now, return original (compression handled server-side or via picker options)
  return uri;
};

export const generateWhatsAppLink = (phone: string, message: string): string => {
  const cleanPhone = phone.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
};

export const generatePhoneLink = (phone: string): string => {
  return `tel:${phone}`;
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getInitials = (name: string | null): string => {
  if (!name) return '?';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};
