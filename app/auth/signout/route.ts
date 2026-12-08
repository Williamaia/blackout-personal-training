import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";
import { getPublicSupabaseConfig } from "@/lib/supabase/env";

export async function GET(request: Request) {
  const { origin, searchParams } = new URL(request.url);
  const login = new URL("/login", origin);
  const error = searchParams.get("error");
  if (error) login.searchParams.set("error", error);

  if (getPublicSupabaseConfig().url) {
    try {
      const supabase = await createServerSupabase();
      await supabase.auth.signOut();
    } catch {
      // Still send the visitor to login.
    }
  }

  return NextResponse.redirect(login);
}
