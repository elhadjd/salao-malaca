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

export interface ContactFormData {
  name: string;
  phone: string;
  serviceType: string;
  message: string;
  email: string
}