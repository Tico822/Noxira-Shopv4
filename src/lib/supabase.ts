import { createClient } from '@supabase/supabase-js';

// Configuration Supabase
// Tu devras remplacer ces valeurs par les tiennes après avoir créé ton projet sur supabase.com
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types pour la base de données
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          role_id: string;
          is_owner: boolean;
          created_at: string;
          last_login: string | null;
        };
        Insert: {
          id?: string;
          email: string;
          name: string;
          role_id: string;
          is_owner?: boolean;
          created_at?: string;
          last_login?: string | null;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string;
          role_id?: string;
          is_owner?: boolean;
          created_at?: string;
          last_login?: string | null;
        };
      };
      products: {
        Row: {
          id: string;
          shop_id: string;
          name: string;
          description: string;
          image_url: string;
          gallery: string[];
          stock: number;
          price: string;
          purchase_price: string;
          category: string;
          private_notes: string;
          last_updated: string;
          low_stock_threshold: number | null;
        };
      };
      sales: {
        Row: {
          id: string;
          shop_id: string;
          product_id: string;
          product_name: string;
          amount: number;
          profit: number;
          customer_name: string;
          customer_email: string | null;
          customer_address: string | null;
          customer_notes: string | null;
          customer_id: string | null;
          user_id: string | null;
          created_at: string;
        };
      };
      customers: {
        Row: {
          id: string;
          shop_id: string;
          name: string;
          email: string | null;
          phone: string | null;
          address: string | null;
          tags: string[];
          notes: string | null;
          total_purchases: number;
          total_spent: number;
          loyalty_points: number;
          created_at: string;
          last_purchase: string | null;
        };
      };
      shops: {
        Row: {
          id: string;
          name: string;
          owner_id: string;
          settings: any;
          created_at: string;
        };
      };
    };
  };
}
