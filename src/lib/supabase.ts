import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export interface Product {
  id: string;
  name: string;
  description: string;
  image_url: string;
  stock: number;
  is_hot: boolean;
  sort_order: number;
}

export interface Banner {
  id: string;
  media_url: string;
  media_type: 'image' | 'video';
  title: string;
  subtitle: string;
  sort_order: number;
}

export interface Review {
  id: string;
  name: string;
  comment: string;
  image_url: string;
  rating: number;
  sort_order: number;
}

export interface ContactInfo {
  name: string;
  phone: string;
  zalo_url: string;
  facebook_url: string;
  avatar_url: string;
}

export const EMPTY_CONTACT: ContactInfo = {
  name: '',
  phone: '',
  zalo_url: '',
  facebook_url: '',
  avatar_url: '',
};

export async function fetchSiteData() {
  const [products, banners, reviews, settings] = await Promise.all([
    supabase.from('products').select('*').order('sort_order').order('created_at'),
    supabase.from('banners').select('*').order('sort_order').order('created_at'),
    supabase.from('reviews').select('*').order('sort_order').order('created_at'),
    supabase.from('settings').select('data').eq('id', 1).maybeSingle(),
  ]);

  const error = products.error || banners.error || reviews.error || settings.error;
  if (error) throw new Error(error.message);

  return {
    products: (products.data || []) as Product[],
    banners: (banners.data || []) as Banner[],
    reviews: (reviews.data || []) as Review[],
    contact: { ...EMPTY_CONTACT, ...((settings.data?.data as ContactInfo) || {}) },
  };
}
