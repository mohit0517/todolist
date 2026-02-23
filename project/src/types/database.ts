export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          color: string;
          icon: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          color?: string;
          icon?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          color?: string;
          icon?: string;
          created_at?: string;
        };
      };
      tasks: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string;
          completed: boolean;
          priority: string;
          due_date: string | null;
          category_id: string | null;
          order_index: number;
          created_at: string;
          updated_at: string;
          completed_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          description?: string;
          completed?: boolean;
          priority?: string;
          due_date?: string | null;
          category_id?: string | null;
          order_index?: number;
          created_at?: string;
          updated_at?: string;
          completed_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          description?: string;
          completed?: boolean;
          priority?: string;
          due_date?: string | null;
          category_id?: string | null;
          order_index?: number;
          created_at?: string;
          updated_at?: string;
          completed_at?: string | null;
        };
      };
      subtasks: {
        Row: {
          id: string;
          task_id: string;
          user_id: string;
          title: string;
          completed: boolean;
          order_index: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          task_id: string;
          user_id: string;
          title: string;
          completed?: boolean;
          order_index?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          task_id?: string;
          user_id?: string;
          title?: string;
          completed?: boolean;
          order_index?: number;
          created_at?: string;
        };
      };
      user_preferences: {
        Row: {
          user_id: string;
          theme: string;
          default_view: string;
          notifications_enabled: boolean;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          theme?: string;
          default_view?: string;
          notifications_enabled?: boolean;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          theme?: string;
          default_view?: string;
          notifications_enabled?: boolean;
          updated_at?: string;
        };
      };
    };
  };
}
