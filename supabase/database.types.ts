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
      audit_log: {
        Row: {
          action: string;
          actor_id: string | null;
          created_at: string;
          id: string;
          new_data: Json | null;
          old_data: Json | null;
          record_id: string;
          table_name: string;
        };
        Insert: {
          action: string;
          actor_id?: string | null;
          created_at?: string;
          id?: string;
          new_data?: Json | null;
          old_data?: Json | null;
          record_id: string;
          table_name: string;
        };
        Update: {
          action?: string;
          actor_id?: string | null;
          created_at?: string;
          id?: string;
          new_data?: Json | null;
          old_data?: Json | null;
          record_id?: string;
          table_name?: string;
        };
        Relationships: [];
      };
      collections: {
        Row: {
          area: string;
          category_slug: string;
          created_at: string;
          created_by: string | null;
          diverted_kg: number;
          donor_family_count: number;
          event_id: string | null;
          id: string;
          import_batch_id: string | null;
          item_count: number | null;
          notes: string | null;
          occurred_on: string;
          pickup_request_id: string | null;
          source: string;
          unit: string;
          updated_at: string;
          weight_kg: number | null;
        };
        Insert: {
          area: string;
          category_slug: string;
          created_at?: string;
          created_by?: string | null;
          diverted_kg?: number;
          donor_family_count?: number;
          event_id?: string | null;
          id?: string;
          import_batch_id?: string | null;
          item_count?: number | null;
          notes?: string | null;
          occurred_on: string;
          pickup_request_id?: string | null;
          source?: string;
          unit: string;
          updated_at?: string;
          weight_kg?: number | null;
        };
        Update: {
          area?: string;
          category_slug?: string;
          created_at?: string;
          created_by?: string | null;
          diverted_kg?: number;
          donor_family_count?: number;
          event_id?: string | null;
          id?: string;
          import_batch_id?: string | null;
          item_count?: number | null;
          notes?: string | null;
          occurred_on?: string;
          pickup_request_id?: string | null;
          source?: string;
          unit?: string;
          updated_at?: string;
          weight_kg?: number | null;
        };
        Relationships: [];
      };
      contact_messages: {
        Row: {
          consent_at: string;
          created_at: string;
          email: string | null;
          has_consent: boolean;
          id: string;
          is_resolved: boolean;
          message: string;
          phone: string | null;
          sender_name: string;
          subject: string;
        };
        Insert: {
          consent_at?: string;
          created_at?: string;
          email?: string | null;
          has_consent: boolean;
          id?: string;
          is_resolved?: boolean;
          message: string;
          phone?: string | null;
          sender_name: string;
          subject: string;
        };
        Update: {
          consent_at?: string;
          created_at?: string;
          email?: string | null;
          has_consent?: boolean;
          id?: string;
          is_resolved?: boolean;
          message?: string;
          phone?: string | null;
          sender_name?: string;
          subject?: string;
        };
        Relationships: [];
      };
      distributions: {
        Row: {
          area: string;
          beneficiaries_count: number;
          category_slug: string;
          created_at: string;
          created_by: string | null;
          event_id: string | null;
          event_label: string | null;
          id: string;
          import_batch_id: string | null;
          item_count: number | null;
          notes: string | null;
          occurred_on: string;
          recipient_contact: string | null;
          recipient_type: string;
          source: string;
          unit: string;
          updated_at: string;
          weight_kg: number | null;
        };
        Insert: {
          area: string;
          beneficiaries_count: number;
          category_slug: string;
          created_at?: string;
          created_by?: string | null;
          event_id?: string | null;
          event_label?: string | null;
          id?: string;
          import_batch_id?: string | null;
          item_count?: number | null;
          notes?: string | null;
          occurred_on: string;
          recipient_contact?: string | null;
          recipient_type: string;
          source?: string;
          unit: string;
          updated_at?: string;
          weight_kg?: number | null;
        };
        Update: {
          area?: string;
          beneficiaries_count?: number;
          category_slug?: string;
          created_at?: string;
          created_by?: string | null;
          event_id?: string | null;
          event_label?: string | null;
          id?: string;
          import_batch_id?: string | null;
          item_count?: number | null;
          notes?: string | null;
          occurred_on?: string;
          recipient_contact?: string | null;
          recipient_type?: string;
          source?: string;
          unit?: string;
          updated_at?: string;
          weight_kg?: number | null;
        };
        Relationships: [];
      };
      impact_baseline: {
        Row: {
          as_of_date: string;
          beneficiaries_reached: number;
          collected_kg: number;
          created_at: string;
          distributed_kg: number;
          diverted_kg: number;
          families_participating: number;
          id: string;
          is_active: boolean;
          source_note: string;
          updated_by: string | null;
        };
        Insert: {
          as_of_date: string;
          beneficiaries_reached?: number;
          collected_kg?: number;
          created_at?: string;
          distributed_kg?: number;
          diverted_kg?: number;
          families_participating?: number;
          id?: string;
          is_active?: boolean;
          source_note: string;
          updated_by?: string | null;
        };
        Update: {
          as_of_date?: string;
          beneficiaries_reached?: number;
          collected_kg?: number;
          created_at?: string;
          distributed_kg?: number;
          diverted_kg?: number;
          families_participating?: number;
          id?: string;
          is_active?: boolean;
          source_note?: string;
          updated_by?: string | null;
        };
        Relationships: [];
      };
      import_batches: {
        Row: {
          created_at: string;
          filename: string;
          id: string;
          imported_by: string | null;
          rolled_back_at: string | null;
          row_count: number;
          status: string;
          target_table: string;
        };
        Insert: {
          created_at?: string;
          filename: string;
          id?: string;
          imported_by?: string | null;
          rolled_back_at?: string | null;
          row_count?: number;
          status?: string;
          target_table: string;
        };
        Update: {
          created_at?: string;
          filename?: string;
          id?: string;
          imported_by?: string | null;
          rolled_back_at?: string | null;
          row_count?: number;
          status?: string;
          target_table?: string;
        };
        Relationships: [];
      };
      item_categories: {
        Row: {
          created_at: string;
          default_unit: string;
          is_accepted_pickup: boolean;
          is_active: boolean;
          name_en: string;
          name_hi: string;
          name_mr: string;
          slug: string;
          sort_order: number;
        };
        Insert: {
          created_at?: string;
          default_unit?: string;
          is_accepted_pickup?: boolean;
          is_active?: boolean;
          name_en: string;
          name_hi?: string;
          name_mr?: string;
          slug: string;
          sort_order?: number;
        };
        Update: {
          created_at?: string;
          default_unit?: string;
          is_accepted_pickup?: boolean;
          is_active?: boolean;
          name_en?: string;
          name_hi?: string;
          name_mr?: string;
          slug?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      pickup_requests: {
        Row: {
          address: string;
          area: string;
          assigned_to: string | null;
          consent_at: string;
          created_at: string;
          donor_name: string;
          email: string | null;
          has_consent: boolean;
          id: string;
          item_types: string[];
          notes: string | null;
          phone: string;
          preferred_slot: string;
          status: string;
          updated_at: string;
        };
        Insert: {
          address: string;
          area: string;
          assigned_to?: string | null;
          consent_at?: string;
          created_at?: string;
          donor_name: string;
          email?: string | null;
          has_consent: boolean;
          id?: string;
          item_types: string[];
          notes?: string | null;
          phone: string;
          preferred_slot: string;
          status?: string;
          updated_at?: string;
        };
        Update: {
          address?: string;
          area?: string;
          assigned_to?: string | null;
          consent_at?: string;
          created_at?: string;
          donor_name?: string;
          email?: string | null;
          has_consent?: boolean;
          id?: string;
          item_types?: string[];
          notes?: string | null;
          phone?: string;
          preferred_slot?: string;
          status?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          created_at: string;
          email: string | null;
          full_name: string;
          id: string;
          is_active: boolean;
          role: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          email?: string | null;
          full_name?: string;
          id: string;
          is_active?: boolean;
          role?: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          email?: string | null;
          full_name?: string;
          id?: string;
          is_active?: boolean;
          role?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      event_registrations: {
        Row: {
          attendee_name: string;
          consent_at: string;
          created_at: string;
          email: string | null;
          event_id: string;
          guests_count: number;
          has_consent: boolean;
          id: string;
          notes: string | null;
          phone: string;
        };
        Insert: {
          attendee_name: string;
          consent_at?: string;
          created_at?: string;
          email?: string | null;
          event_id: string;
          guests_count?: number;
          has_consent: boolean;
          id?: string;
          notes?: string | null;
          phone: string;
        };
        Update: {
          attendee_name?: string;
          consent_at?: string;
          created_at?: string;
          email?: string | null;
          event_id?: string;
          guests_count?: number;
          has_consent?: boolean;
          id?: string;
          notes?: string | null;
          phone?: string;
        };
        Relationships: [];
      };
      events: {
        Row: {
          cover_image_url: string | null;
          created_at: string;
          created_by: string | null;
          description_en: string;
          description_hi: string;
          description_mr: string;
          ends_at: string | null;
          gallery_urls: Json;
          id: string;
          is_past: boolean;
          is_published: boolean;
          location: string;
          slug: string;
          starts_at: string;
          summary_en: string;
          summary_hi: string;
          summary_mr: string;
          title_en: string;
          title_hi: string;
          title_mr: string;
          updated_at: string;
        };
        Insert: {
          cover_image_url?: string | null;
          created_at?: string;
          created_by?: string | null;
          description_en?: string;
          description_hi?: string;
          description_mr?: string;
          ends_at?: string | null;
          gallery_urls?: Json;
          id?: string;
          is_past?: boolean;
          is_published?: boolean;
          location: string;
          slug: string;
          starts_at: string;
          summary_en?: string;
          summary_hi?: string;
          summary_mr?: string;
          title_en: string;
          title_hi?: string;
          title_mr?: string;
          updated_at?: string;
        };
        Update: {
          cover_image_url?: string | null;
          created_at?: string;
          created_by?: string | null;
          description_en?: string;
          description_hi?: string;
          description_mr?: string;
          ends_at?: string | null;
          gallery_urls?: Json;
          id?: string;
          is_past?: boolean;
          is_published?: boolean;
          location?: string;
          slug?: string;
          starts_at?: string;
          summary_en?: string;
          summary_hi?: string;
          summary_mr?: string;
          title_en?: string;
          title_hi?: string;
          title_mr?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      gallery_items: {
        Row: {
          category_slug: string;
          created_at: string;
          created_by: string | null;
          howto_steps_en: string;
          howto_steps_hi: string;
          howto_steps_mr: string;
          id: string;
          image_alt_en: string;
          image_alt_hi: string;
          image_alt_mr: string;
          image_url: string;
          is_published: boolean;
          slug: string;
          sort_order: number;
          story_en: string;
          story_hi: string;
          story_mr: string;
          title_en: string;
          title_hi: string;
          title_mr: string;
          updated_at: string;
        };
        Insert: {
          category_slug?: string;
          created_at?: string;
          created_by?: string | null;
          howto_steps_en?: string;
          howto_steps_hi?: string;
          howto_steps_mr?: string;
          id?: string;
          image_alt_en?: string;
          image_alt_hi?: string;
          image_alt_mr?: string;
          image_url: string;
          is_published?: boolean;
          slug: string;
          sort_order?: number;
          story_en?: string;
          story_hi?: string;
          story_mr?: string;
          title_en: string;
          title_hi?: string;
          title_mr?: string;
          updated_at?: string;
        };
        Update: {
          category_slug?: string;
          created_at?: string;
          created_by?: string | null;
          howto_steps_en?: string;
          howto_steps_hi?: string;
          howto_steps_mr?: string;
          id?: string;
          image_alt_en?: string;
          image_alt_hi?: string;
          image_alt_mr?: string;
          image_url?: string;
          is_published?: boolean;
          slug?: string;
          sort_order?: number;
          story_en?: string;
          story_hi?: string;
          story_mr?: string;
          title_en?: string;
          title_hi?: string;
          title_mr?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      report_months: {
        Row: {
          created_at: string;
          finalised_at: string | null;
          finalised_by: string | null;
          is_finalised: boolean;
          month_key: string;
          notes: string | null;
          snapshot_json: Json;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          finalised_at?: string | null;
          finalised_by?: string | null;
          is_finalised?: boolean;
          month_key: string;
          notes?: string | null;
          snapshot_json?: Json;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          finalised_at?: string | null;
          finalised_by?: string | null;
          is_finalised?: boolean;
          month_key?: string;
          notes?: string | null;
          snapshot_json?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      stories: {
        Row: {
          body_en: string;
          body_hi: string;
          body_mr: string;
          consent_recorded_at: string;
          created_at: string;
          created_by: string | null;
          featured_name: string | null;
          has_featured_consent: boolean;
          id: string;
          image_alt: string;
          image_url: string | null;
          is_featured_on_dashboard: boolean;
          is_published: boolean;
          location_label: string;
          slug: string;
          summary_en: string;
          summary_hi: string;
          summary_mr: string;
          title_en: string;
          title_hi: string;
          title_mr: string;
          updated_at: string;
        };
        Insert: {
          body_en?: string;
          body_hi?: string;
          body_mr?: string;
          consent_recorded_at?: string;
          created_at?: string;
          created_by?: string | null;
          featured_name?: string | null;
          has_featured_consent?: boolean;
          id?: string;
          image_alt?: string;
          image_url?: string | null;
          is_featured_on_dashboard?: boolean;
          is_published?: boolean;
          location_label?: string;
          slug: string;
          summary_en?: string;
          summary_hi?: string;
          summary_mr?: string;
          title_en: string;
          title_hi?: string;
          title_mr?: string;
          updated_at?: string;
        };
        Update: {
          body_en?: string;
          body_hi?: string;
          body_mr?: string;
          consent_recorded_at?: string;
          created_at?: string;
          created_by?: string | null;
          featured_name?: string | null;
          has_featured_consent?: boolean;
          id?: string;
          image_alt?: string;
          image_url?: string | null;
          is_featured_on_dashboard?: boolean;
          is_published?: boolean;
          location_label?: string;
          slug?: string;
          summary_en?: string;
          summary_hi?: string;
          summary_mr?: string;
          title_en?: string;
          title_hi?: string;
          title_mr?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      volunteers: {
        Row: {
          affiliation: string | null;
          availability: string;
          consent_at: string;
          created_at: string;
          email: string | null;
          full_name: string;
          has_consent: boolean;
          heard_about: string;
          id: string;
          notes: string | null;
          phone: string;
          skills: string;
          status: string;
          updated_at: string;
        };
        Insert: {
          affiliation?: string | null;
          availability: string;
          consent_at?: string;
          created_at?: string;
          email?: string | null;
          full_name: string;
          has_consent: boolean;
          heard_about: string;
          id?: string;
          notes?: string | null;
          phone: string;
          skills?: string;
          status?: string;
          updated_at?: string;
        };
        Update: {
          affiliation?: string | null;
          availability?: string;
          consent_at?: string;
          created_at?: string;
          email?: string | null;
          full_name?: string;
          has_consent?: boolean;
          heard_about?: string;
          id?: string;
          notes?: string | null;
          phone?: string;
          skills?: string;
          status?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      v_event_impact: {
        Row: {
          beneficiaries_reached: number | null;
          collected_count: number | null;
          collected_kg: number | null;
          distributed_kg: number | null;
          event_id: string | null;
          slug: string | null;
        };
        Relationships: [];
      };
      v_impact_by_category: {
        Row: {
          beneficiaries_reached: number | null;
          collected_count: number | null;
          collected_kg: number | null;
          default_unit: string | null;
          distributed_count: number | null;
          distributed_kg: number | null;
          diverted_kg: number | null;
          name_en: string | null;
          name_hi: string | null;
          name_mr: string | null;
          slug: string | null;
          sort_order: number | null;
        };
        Relationships: [];
      };
      v_impact_by_destination: {
        Row: {
          beneficiaries_reached: number | null;
          distributed_count: number | null;
          distributed_kg: number | null;
          distribution_entries: number | null;
          recipient_type: string | null;
        };
        Relationships: [];
      };
      v_impact_by_month: {
        Row: {
          beneficiaries_reached: number | null;
          collected_count: number | null;
          collected_kg: number | null;
          distributed_count: number | null;
          distributed_kg: number | null;
          diverted_kg: number | null;
          families_participating: number | null;
          month_key: string | null;
        };
        Relationships: [];
      };
      v_impact_freshness: {
        Row: {
          baseline_date: string | null;
          baseline_source: string | null;
          collection_rows: number | null;
          distribution_rows: number | null;
          last_updated_on: string | null;
          latest_collection_date: string | null;
          latest_distribution_date: string | null;
        };
        Relationships: [];
      };
      v_impact_totals: {
        Row: {
          baseline_beneficiaries: number | null;
          baseline_collected_kg: number | null;
          baseline_families: number | null;
          logged_collected_items_count: number | null;
          logged_collected_kg: number | null;
          logged_distributed_items_count: number | null;
          logged_distributed_kg: number | null;
          logged_diverted_kg: number | null;
          total_beneficiaries: number | null;
          total_collected_kg: number | null;
          total_distributed_kg: number | null;
          total_diverted_kg: number | null;
          total_families: number | null;
        };
        Relationships: [];
      };
    };
    Functions: {
      current_user_role: {
        Args: Record<PropertyKey, never>;
        Returns: string;
      };
      get_filtered_impact: {
        Args: {
          p_category?: string | null;
          p_end_date?: string | null;
          p_start_date?: string | null;
        };
        Returns: Json;
      };
      get_monthly_aggregate_report: {
        Args: {
          p_month_key: string;
        };
        Returns: Json;
      };
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      is_team_or_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
