import type { PriceList } from "../components/HairServices";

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
export interface MediaAsset {
    id: number;
    site_media_group_id: number;
    type: 'image' | 'video';
    title: string;
    description: string;
    media_url: string;
    thumbnail_url: string;
    provider: string | null;
    placement: string;
    button_label: string | null;
    button_url: string | null;
    metadata: any;
    sort_order: number;
    is_featured: boolean;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface MediaGroup {
    id: number;
    name: string;
    description: string;
    placement: string;
    sort_order: number;
    is_active: boolean;
    media_assets: MediaAsset[];
    created_at: string;
    updated_at: string;
}
export interface NailServicesProps {
    priceLists?: PriceList[];
    isLoading?: boolean;
    error?: string | null;
}

export interface ServiceItem {
    id: number;
    name: string;
    price?: number;
    discount?: number;
    currency: string;
    minQuantity: number;
    category: 'adult' | 'kids';
    serviceType: 'manicure' | 'pedicure' | 'both';
    isPremium?: boolean;
    validUntil?: Date;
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
  id: number;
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