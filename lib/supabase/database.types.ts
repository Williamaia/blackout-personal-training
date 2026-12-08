export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      authorized_emails: {
        Row: {
          email: string;
          display_name: string;
          created_at: string;
          created_by: string | null;
        };
        Insert: {
          email: string;
          display_name: string;
          created_at?: string;
          created_by?: string | null;
        };
        Update: {
          email?: string;
          display_name?: string;
          created_at?: string;
          created_by?: string | null;
        };
        Relationships: [];
      };
      access_attempts: {
        Row: {
          id: string;
          email: string | null;
          auth_user_id: string | null;
          reason: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          email?: string | null;
          auth_user_id?: string | null;
          reason: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string | null;
          auth_user_id?: string | null;
          reason?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          avatar_url: string | null;
          auth_provider: string | null;
          preferences: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string;
          avatar_url?: string | null;
          auth_provider?: string | null;
          preferences?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          avatar_url?: string | null;
          auth_provider?: string | null;
          preferences?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      workouts: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string;
          muscle_groups: string[];
          weekdays: number[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          user_id: string;
          name: string;
          description?: string;
          muscle_groups?: string[];
          weekdays?: number[];
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          description?: string;
          muscle_groups?: string[];
          weekdays?: number[];
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      workout_exercises: {
        Row: {
          id: string;
          workout_id: string;
          user_id: string;
          position: number;
          catalog_id: string | null;
          name: string;
          muscle_group: string;
          gif_path: string;
          sets: number;
          reps: string;
          rest_seconds: number;
          weight_kg: number;
          notes: string;
        };
        Insert: {
          id: string;
          workout_id: string;
          user_id: string;
          position?: number;
          catalog_id?: string | null;
          name: string;
          muscle_group?: string;
          gif_path?: string;
          sets?: number;
          reps?: string;
          rest_seconds?: number;
          weight_kg?: number;
          notes?: string;
        };
        Update: {
          id?: string;
          workout_id?: string;
          user_id?: string;
          position?: number;
          catalog_id?: string | null;
          name?: string;
          muscle_group?: string;
          gif_path?: string;
          sets?: number;
          reps?: string;
          rest_seconds?: number;
          weight_kg?: number;
          notes?: string;
        };
        Relationships: [];
      };
      history_entries: {
        Row: {
          id: string;
          user_id: string;
          workout_id: string | null;
          workout_name: string;
          started_at: string;
          finished_at: string;
          duration_ms: number;
          total_volume: number;
          total_sets: number;
          completed_sets: number;
          payload: Json;
        };
        Insert: {
          id: string;
          user_id: string;
          workout_id?: string | null;
          workout_name: string;
          started_at: string;
          finished_at: string;
          duration_ms?: number;
          total_volume?: number;
          total_sets?: number;
          completed_sets?: number;
          payload?: Json;
        };
        Update: {
          id?: string;
          user_id?: string;
          workout_id?: string | null;
          workout_name?: string;
          started_at?: string;
          finished_at?: string;
          duration_ms?: number;
          total_volume?: number;
          total_sets?: number;
          completed_sets?: number;
          payload?: Json;
        };
        Relationships: [];
      };
      body_metrics: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          weight_kg: number | null;
          chest_cm: number | null;
          waist_cm: number | null;
          hips_cm: number | null;
          arm_cm: number | null;
          thigh_cm: number | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          user_id: string;
          date: string;
          weight_kg?: number | null;
          chest_cm?: number | null;
          waist_cm?: number | null;
          hips_cm?: number | null;
          arm_cm?: number | null;
          thigh_cm?: number | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          date?: string;
          weight_kg?: number | null;
          chest_cm?: number | null;
          waist_cm?: number | null;
          hips_cm?: number | null;
          arm_cm?: number | null;
          thigh_cm?: number | null;
          notes?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      data_migrations: {
        Row: {
          id: string;
          user_id: string;
          source: string;
          status: string;
          stats: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          source: string;
          status: string;
          stats?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          source?: string;
          status?: string;
          stats?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      claim_profile: {
        Args: Record<PropertyKey, never>;
        Returns: Json;
      };
      migrate_local_snapshot: {
        Args: { payload: Json };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
