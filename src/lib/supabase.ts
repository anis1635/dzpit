import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Article {
  id: string;
  title: string;
  slug: string;
  author: string;
  category: string;
  summary: string;
  main_image: string | null;
  gallery: string[];
  video_embed: string | null;
  content: string;
  published_at: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface Video {
  id: string;
  title: string;
  thumbnail_image: string;
  video_link: string;
  description: string;
  published_at: string;
  created_at: string;
}

export const CATEGORIES = [
  'Télécom',
  'Intelligence Artificielle',
  'Cybersécurité',
  'Mobile et Smartphone',
  'Autres'
] as const;

export type Category = typeof CATEGORIES[number];
