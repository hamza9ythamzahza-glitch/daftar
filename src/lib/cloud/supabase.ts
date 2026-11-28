import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { CLOUD_ENABLED, SUPABASE_ANON_KEY, SUPABASE_URL } from "./config";

let client: SupabaseClient | null = null;

/** Browser-only Supabase client (null on the server or when not configured). */
export function getSupabase(): SupabaseClient | null {
  if (!CLOUD_ENABLED || typeof window === "undefined") return null;
  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: "implicit",
        storageKey: "daftar-auth-v1",
      },
    });
  }
  return client;
}
