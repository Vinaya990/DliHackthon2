import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      departments: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          manager_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          manager_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          manager_id?: string | null;
          created_at?: string;
        };
      };
      user_profiles: {
        Row: {
          id: string;
          username: string;
          role: 'admin' | 'manager' | 'employee';
          department_id: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          username: string;
          role: 'admin' | 'manager' | 'employee';
          department_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          role?: 'admin' | 'manager' | 'employee';
          department_id?: string | null;
          created_at?: string;
        };
      };
      leave_types: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          max_days_per_year: number;
          can_carry_forward: boolean;
          color: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          max_days_per_year?: number;
          can_carry_forward?: boolean;
          color?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          max_days_per_year?: number;
          can_carry_forward?: boolean;
          color?: string;
          created_at?: string;
        };
      };
      leave_balances: {
        Row: {
          id: string;
          user_id: string;
          leave_type_id: string;
          balance: number;
          used: number;
          year: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          leave_type_id: string;
          balance?: number;
          used?: number;
          year?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          leave_type_id?: string;
          balance?: number;
          used?: number;
          year?: number;
          created_at?: string;
        };
      };
      leave_requests: {
        Row: {
          id: string;
          user_id: string;
          leave_type_id: string;
          start_date: string;
          end_date: string;
          days_requested: number;
          reason: string | null;
          status: 'pending' | 'approved' | 'rejected';
          manager_id: string | null;
          manager_comments: string | null;
          approved_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          leave_type_id: string;
          start_date: string;
          end_date: string;
          days_requested: number;
          reason?: string | null;
          status?: 'pending' | 'approved' | 'rejected';
          manager_id?: string | null;
          manager_comments?: string | null;
          approved_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          leave_type_id?: string;
          start_date?: string;
          end_date?: string;
          days_requested?: number;
          reason?: string | null;
          status?: 'pending' | 'approved' | 'rejected';
          manager_id?: string | null;
          manager_comments?: string | null;
          approved_at?: string | null;
          created_at?: string;
        };
      };
    };
  };
};