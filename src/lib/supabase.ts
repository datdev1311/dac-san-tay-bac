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
  gift_condition: string;
  gift_product: string;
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

export interface ContactPerson {
  id: string;
  name: string;
  phone: string;
  zalo_url: string;
  facebook_url: string;
  avatar_url: string;
  sort_order: number;
}

export const EMPTY_CONTACT: Omit<ContactPerson, 'id'> = {
  name: '',
  phone: '',
  zalo_url: '',
  facebook_url: '',
  avatar_url: '',
  sort_order: 0,
};

export async function fetchSiteData() {
  const [products, banners, reviews, contacts] = await Promise.all([
    supabase.from('products').select('*').order('sort_order').order('created_at'),
    supabase.from('banners').select('*').order('sort_order').order('created_at'),
    supabase.from('reviews').select('*').order('sort_order').order('created_at'),
    supabase.from('contacts').select('*').order('sort_order').order('created_at'),
  ]);

  const error = products.error || banners.error || reviews.error || contacts.error;
  if (error) throw new Error(error.message);

  return {
    products: (products.data || []) as Product[],
    banners: (banners.data || []) as Banner[],
    reviews: (reviews.data || []) as Review[],
    contacts: (contacts.data || []) as ContactPerson[],
  };
}
