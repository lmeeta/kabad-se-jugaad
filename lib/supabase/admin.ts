import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/supabase/database.types";

/** Creates a privileged server-only Supabase admin client using the service role key. */
export function createAdminSupabaseClient(): SupabaseClient<Database> | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    return null;
  }

  return createClient<Database>(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
