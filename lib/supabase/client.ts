import { createBrowserClient } from "@supabase/ssr";

import type { Database } from "@/supabase/database.types";

export type BrowserSupabaseClient = ReturnType<typeof createBrowserClient<Database>>;

/** Creates a browser Supabase client using public anon credentials. */
export function createBrowserSupabaseClient(): BrowserSupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error("Supabase public environment variables are not configured.");
  }

  return createBrowserClient<Database>(url, anonKey);
}
