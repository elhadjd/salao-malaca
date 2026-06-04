// src/types/index.ts
export interface ServiceItem {
  name: string;
  price?: number;
  priceRange?: string;
  prices?: {
    curto?: number;
    medio?: number;
    comprido?: number;
  };
  note?: string;
  description?: string;
}

export interface ServiceCategory {
  title: string;
  items: ServiceItem[];
}

export interface GalleryImage {
  id: number;
  src: string;
  title: string;
  description: string;
  category: 'hair' | 'nails' | 'braids' | 'makeup';
}

export type MediaType = 'image' | 'video';

export interface MediaItem {
  id: string;
  title: string;
  description?: string;
  url: string;
  thumbnailUrl?: string;
  type: MediaType;
}

export interface MediaGroup {
  id: string;
  title: string;
  description: string;
  media: MediaItem[];
}

export interface PriceItem {
  id: string;
  title: string;
  description?: string;
  price: number | string;
}

export interface PriceGroup {
  id: string;
  title: string;
  description?: string;
  items: PriceItem[];
}

export interface ContactFormData {
  name: string;
  phone: string;
  serviceType: string;
  message: string;
  email: string
}