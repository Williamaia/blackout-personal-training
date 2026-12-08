import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/lib/supabase/database.types";

export function createBrowserSupabase(url: string, anonKey: string) {
  return createBrowserClient<Database>(url, anonKey);
}
