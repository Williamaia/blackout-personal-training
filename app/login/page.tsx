import { LoginView } from "@/components/auth/login-view";
import { createServerSupabase } from "@/lib/supabase/server";
import { getPublicSupabaseConfig, isOauthEnabled } from "@/lib/supabase/env";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Entrar" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const config = getPublicSupabaseConfig();

  if (config.url && config.anonKey) {
    try {
      const supabase = await createServerSupabase();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("id")
          .eq("id", user.id)
          .maybeSingle();
        if (profile) redirect("/");
      }
    } catch {
      // Stay on login if Auth is unreachable.
    }
  }

  return (
    <LoginView
      errorCode={error}
      supabaseUrl={config.url}
      supabaseAnonKey={config.anonKey}
      oauthEnabled={isOauthEnabled()}
    />
  );
}
